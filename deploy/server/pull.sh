#!/bin/bash
# From pos-business 3fd235c (deploy/server/pull.sh), the super admin's kit; keep in step.
set -e
source "$(dirname "$0")/common.sh"

# Fetch the image without restarting anything. IMAGE_TAG=<env>-<sha> ./pull.sh for one build.
login_ecr
docker pull "$IMAGE"
