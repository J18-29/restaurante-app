#!/usr/bin/env bash
set -euo pipefail

# Iniciar Nginx en primer plano para enrutar el tráfico web y proxy del restaurante
echo "Iniciando servicio Nginx del restaurante..."
exec nginx -g "daemon off;"
