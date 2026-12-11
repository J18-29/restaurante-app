#!/usr/bin/env bash
set -euo pipefail

echo "Iniciando entorno Node..."

if [ "$#" -gt 0 ]; then
  exec "$@"
fi

exec tail -f /dev/null
