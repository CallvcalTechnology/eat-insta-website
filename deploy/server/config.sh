#!/bin/bash
# From pos-business 3fd235c (deploy/server/config.sh), the super admin's kit, changed for the website: one environment only, its folder, domain, containers, ports, ECR repository and the nginx limits; keep the rest in step.

# Everything the scripts need to know: where things are, which image, how much memory.
#
# The website has ONE environment, the live one (owner, 2026-12-12: "not qa, only live"):
#   /var/www/eatinsta_pos/website   https://eatinsta.com (and www.)
# beside the other apps' folders in /var/www/eatinsta_pos.
SERVER_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DEPLOY_ENV="production"

AWS_REGION="ap-south-1"
ECR_REGISTRY="572638914162.dkr.ecr.ap-south-1.amazonaws.com"
ECR_REPOSITORY="eatinsta-website"

# nginx listens on 8080 inside the container (deploy/nginx/site.conf). Only the loopback port is
# published; Apache proxies the domain to it. 4120/4121 are pos-backend's, 4130/4131 the super
# admin's, 4140/4141 Eatinsta Insights' and 4150/4151 pos-business'.
APP_PORT="8080"

# nginx serving static files needs a few MB; the cap only stops a fault from eating the shared
# server's memory.
MEMORY="64m"
CPU="0.25"
DOMAIN="eatinsta.com"
APP_CONTAINER="eatinsta-pos-website"
HOST_PORT="4160"
TAG_PREFIX="production"
DEFAULT_TAG="latest"

# The workflow passes the tag it just built (production-<git sha>). By hand: ./deploy.sh deploys
# latest; IMAGE_TAG=production-<git sha> ./deploy.sh deploys, or rolls back to, that build.
IMAGE_TAG="${IMAGE_TAG:-$DEFAULT_TAG}"

# Only production builds carry the live address; refuse any other tag before anything is pulled.
case "$IMAGE_TAG" in
  "$DEFAULT_TAG" | "$TAG_PREFIX"-*) ;;
  *)
    echo "!! IMAGE_TAG=$IMAGE_TAG is not a $DEPLOY_ENV build: use $DEFAULT_TAG or $TAG_PREFIX-<git sha>" >&2
    exit 1
    ;;
esac

IMAGE="${IMAGE:-$ECR_REGISTRY/$ECR_REPOSITORY:$IMAGE_TAG}"
