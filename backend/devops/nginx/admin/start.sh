#!/usr/bin/env bash
set -euo pipefail

echo "Iniciando servicio Nginx..."
exec nginx -g "daemon off;"
