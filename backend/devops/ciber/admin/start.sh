#!/usr/bin/env bash
set -euo pipefail

echo "Iniciando servicio de seguridad y cortafuegos del restaurante..."

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FIREWALL_SCRIPT="${SCRIPT_DIR}/makefirewall.sh"

if [ ! -f "$FIREWALL_SCRIPT" ] && [ -f "/root/devops/ciber/admin/makefirewall.sh" ]; then
  FIREWALL_SCRIPT="/root/devops/ciber/admin/makefirewall.sh"
fi

if [ -f "$FIREWALL_SCRIPT" ]; then
  chmod +x "$FIREWALL_SCRIPT" 2>/dev/null || true
  if ! "$FIREWALL_SCRIPT"; then
    echo "Aviso: no se pudieron aplicar las reglas de cortafuegos del restaurante (revisa permisos o capacidades NET_ADMIN/UFW)" >&2
  fi
else
  echo "Aviso: no se encontro makefirewall.sh en ${SCRIPT_DIR} ni en /root/devops/ciber/admin/" >&2
fi

echo "Servicio de seguridad del restaurante en marcha."
exec tail -f /dev/null
