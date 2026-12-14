#!/usr/bin/env bash
set -euo pipefail

cd "${APP_DIR:-/app}"

if [ "$#" -gt 0 ]; then
  exec "$@"
fi

echo "Error: no se ha proporcionado ningún comando a start.sh" >&2
exit 1
