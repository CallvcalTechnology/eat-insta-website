#!/bin/bash
# From pos-business 3fd235c (deploy/server/stop.sh), the super admin's kit; keep in step.
source "$(dirname "$0")/common.sh"

# Stop and remove the site's container; the image stays. Start it again with ./app.sh
stop_remove_container "$APP_CONTAINER" 10
echo "==> $APP_CONTAINER stopped"
