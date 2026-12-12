# eatinsta-website

Eatinsta's public website: one product page for EatInsta POS IQ, and the legal pages that the
Play Store, Google sign-in verification and Razorpay ask for.

| Page | Path | Source |
|---|---|---|
| Home | `/` | `src/app/page.tsx` |
| Privacy policy | `/privacy/` | `src/content/legal/privacy.md` |
| Terms of service | `/terms/` | `src/content/legal/terms.md` |
| Refunds and cancellations | `/refunds/` | `src/content/legal/refunds.md` |
| Delete your account or data | `/delete-account/` | `src/content/legal/delete-account.md` (the Play Store's account-deletion URL) |
| Contact and grievances | `/contact/` | `src/app/contact/page.tsx` |

It is a fully static site (Next.js 16, `output: 'export'`): no server, no cookies, no analytics,
no outside scripts. Fonts are downloaded at build time and served from the site itself.

## Run it

```bash
npm install
npm run dev          # http://localhost:3330
npm run build        # writes the site to out/
npm run preview      # serves out/ at http://localhost:3331
npm test             # unit tests: the bill adds up, every legal fact resolves, banned claims
npm run lint
npm run typecheck
```

## Editing the words

- **Company facts** (legal name, address, emails, grievance officer, retention periods, refund
  window…) live only in `src/content/company.ts`. The legal texts use them as `{{name}}`, so each
  is written once.
  - Set `confirmed: true` once the owner (and, for legal terms, the lawyer) has signed off a value.
  - An unconfirmed value is highlighted on the page, and the legal pages say they are a draft.
- **Legal texts** are plain Markdown in `src/content/legal/`, so a lawyer can edit them directly.
  `## ` headings become the contents list. Change the `version` in `src/lib/legal.ts` with any
  change to the text.
  - The privacy policy's version must match the in-app notice (`privacy_notice.dart`, 2026-12-07).
- When a lawyer has signed off a whole text, set its flag in `LEGAL_REVIEW` (`company.ts`).

## Before going public

```bash
npm run check:launch
```

It fails, and lists what is left, while any company fact is unconfirmed or any legal text is not
signed off. Point the public domain at the site only once it passes.

## Deploy

The site is live-only (no qa): **https://eatinsta.com**, served by an nginx container on the
shared Eatinsta server, behind Apache. Push the `production` branch and GitHub Actions
(`.github/workflows/deploy.yml`) typechecks, lints, tests, builds the image, pushes it to ECR
(`572638914162.dkr.ecr.ap-south-1.amazonaws.com/eatinsta-website`, tags `production-<sha>` and
`latest`) and runs `deploy/server/deploy.sh` on the server. Pushing `main` deploys nothing.

| | |
|---|---|
| Server folder | `/var/www/eatinsta_pos/website` |
| Container | `eatinsta-pos-website`, 127.0.0.1:4160 → nginx :8080, read-only, 64 MB |
| Apache site | `eatinsta-pos-website` (+ `-le-ssl`): eatinsta.com and www.eatinsta.com |
| Health | `/healthz` answers `ok` |

On the server, in the folder: `./status.sh`, `./logs.sh`, `./deploy.sh` (redeploy `latest`),
`IMAGE_TAG=production-<sha> ./deploy.sh` (roll back to one build). A deploy whose container does
not answer `/healthz` puts the previous one back.

The workflow needs, under the repository's Settings → Secrets and variables → Actions, the same
values as pos-business: secrets `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` (the `ecr` IAM
user) and `SSH_PRIVATE_KEY`; variables `SSH_HOST` (`13.205.83.22`) and `SSH_KNOWN_HOSTS`.

Search engines are told to stay away (`robots.txt` disallows everything, no sitemap) until the
build is production **and** `npm run check:launch` would pass, so draft pages with placeholders
are reachable by reviewers but never indexed.

The security headers (Content-Security-Policy and the rest) are set by nginx,
`deploy/nginx/headers.conf`; HTTPS and its redirect are Apache's (certbot).

After it is live, give the URLs to:

- the app's release build: `--dart-define=EATINSTA_PRIVACY_URL=https://<domain>/privacy/`;
- Google Cloud → OAuth consent screen: home page, privacy policy and terms of service links;
- Play Console: privacy policy URL, and `/delete-account/` as the account-deletion URL;
- Razorpay: website, terms, refunds and contact pages for the account's website review.

## Design

The design record is `../EATINSTA_WEBSITE_DESIGN.md`.
