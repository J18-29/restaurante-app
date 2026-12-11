#!/usr/bin/env bash
set -euo pipefail

echo "Iniciando servicio de ciberseguridad..."

if [ -x /root/devops/ciber/admin/makefirewall.sh ]; then
  /root/devops/ciber/admin/makefirewall.sh || echo "Aviso: no se pudo aplicar makefirewall.sh (comprueba permisos/capacidades del contenedor)"
fi

exec tail -f /dev/null
