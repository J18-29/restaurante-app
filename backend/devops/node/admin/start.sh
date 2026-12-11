#!/usr/bin/env bash
set -euo pipefail

# Preparar el entorno Node.js para los servicios y aplicaciones del restaurante
echo "Iniciando entorno Node.js del restaurante..."

# Si se indica un comando o script concreto (por ejemplo node dist/main.js), ejecutarlo
if [ "$#" -gt 0 ]; then
  exec "$@"
fi

# Mantener el contenedor en espera cuando no se pasa un comando inicial
exec tail -f /dev/null
