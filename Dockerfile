# Eatinsta's public website (eatinsta.com): a static Next.js export served by nginx.
#
# ONE IMAGE BELONGS TO ONE ENVIRONMENT. `next build` writes NEXT_PUBLIC_SITE_URL (canonical links,
# share cards, sitemap) and NEXT_PUBLIC_SITE_ENV (whether search engines may index it) into the
# HTML, so .github/workflows/deploy.yml builds production and qa separately and tags each image
# with its environment's name; deploy/server/config.sh refuses the other one's tags.
#
#   docker build --build-arg NEXT_PUBLIC_SITE_URL=https://qa.eatinsta.com \
#                --build-arg NEXT_PUBLIC_SITE_ENV=qa -t eatinsta-website .

# The export is plain files, the same on every CPU, so the build runs natively on whatever builds
# the image and only the nginx stage is for the server's platform.
FROM --platform=$BUILDPLATFORM node:22-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_SITE_ENV
# A page whose canonical link points nowhere, or at another environment, is worse than no build.
RUN case "$NEXT_PUBLIC_SITE_URL" in \
      https://*) ;; \
      *) echo "NEXT_PUBLIC_SITE_URL must be an https:// URL, got '$NEXT_PUBLIC_SITE_URL'" >&2; exit 1 ;; \
    esac; \
    case "$NEXT_PUBLIC_SITE_ENV" in \
      production|qa) ;; \
      *) echo "NEXT_PUBLIC_SITE_ENV must be production or qa, got '$NEXT_PUBLIC_SITE_ENV'" >&2; exit 1 ;; \
    esac
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

# Runs as a non-root user and listens on 8080; nothing but the exported files is in it.
FROM nginxinc/nginx-unprivileged:1.27-alpine AS runtime
COPY deploy/nginx/site.conf /etc/nginx/conf.d/default.conf
COPY deploy/nginx/headers.conf /etc/nginx/snippets/headers.conf
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 8080
