#!/usr/bin/env bash
set -euo pipefail

echo "Iniciando servicio PostgreSQL..."

if [ "$#" -gt 0 ]; then
  exec "$@"
fi

service postgresql start
exec tail -f /dev/null
