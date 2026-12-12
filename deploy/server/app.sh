#!/bin/bash
# From pos-business 3fd235c (deploy/server/app.sh), the super admin's kit, changed for the website: no .env and no Node settings, since nginx serves files; keep the rest in step.
set -e
source "$(dirname "$0")/common.sh"

# (Re)start the site on the image already pulled, then wait until it answers /healthz.
# Everything the site needs is built into its image; there is no .env.
stop_remove_container "$APP_CONTAINER" 10

docker run -d \
  --name "$APP_CONTAINER" \
  -p "127.0.0.1:$HOST_PORT:$APP_PORT" \
  --memory="$MEMORY" \
  --memory-swap="$MEMORY" \
  --cpus="$CPU" \
  --read-only \
  --tmpfs /tmp:size=16m \
  --restart unless-stopped \
  --stop-timeout 10 \
  --log-opt max-size=10m \
  --log-opt max-file=3 \
  "$IMAGE" >/dev/null

wait_ready "$APP_CONTAINER" "$HOST_PORT"
