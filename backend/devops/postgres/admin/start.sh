#!/usr/bin/env bash
set -euo pipefail

# Arrancar el servicio de base de datos PostgreSQL para los datos del restaurante
echo "Iniciando servicio PostgreSQL del restaurante..."

# Si se pasan argumentos al contenedor/script, cederles el control directamente
if [ "$#" -gt 0 ]; then
  exec "$@"
fi

# Iniciar el clúster/servicio PostgreSQL y mantener el proceso vivo
service postgresql start
exec tail -f /dev/null
