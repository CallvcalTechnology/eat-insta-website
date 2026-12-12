#!/bin/bash
# From pos-business 3fd235c (deploy/server/logs.sh), the super admin's kit; keep in step.
source "$(dirname "$0")/config.sh"

# ./logs.sh [lines, default 200]   follows the site's log; Ctrl-C to stop
docker logs -f --tail "${1:-200}" "$APP_CONTAINER"
