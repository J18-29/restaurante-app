#!/usr/bin/env bash
set -euo pipefail

# Mensaje inicial indicando el arranque del servicio de seguridad del restaurante
echo "Iniciando servicio de seguridad y cortafuegos del restaurante..."

# Resolver el directorio donde está ubicado este script para localizar makefirewall.sh
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FIREWALL_SCRIPT="${SCRIPT_DIR}/makefirewall.sh"

# Ruta alternativa por si el script se invoca desde una ruta montada en /root/devops
if [ ! -f "$FIREWALL_SCRIPT" ] && [ -f "/root/devops/ciber/admin/makefirewall.sh" ]; then
  FIREWALL_SCRIPT="/root/devops/ciber/admin/makefirewall.sh"
fi

# Aplicar las reglas del cortafuegos si existe el script; si no hay permisos/UFW, avisar sin tumbar el proceso
if [ -f "$FIREWALL_SCRIPT" ]; then
  chmod +x "$FIREWALL_SCRIPT" 2>/dev/null || true
  "$FIREWALL_SCRIPT" || echo "Aviso: no se pudieron aplicar las reglas de cortafuegos del restaurante (revisa permisos o capacidades UFW)"
else
  echo "Aviso: no se encontro makefirewall.sh en ${SCRIPT_DIR} ni en /root/devops/ciber/admin/"
fi

# Confirmar que el servicio queda listo y mantener el proceso vivo en primer plano
echo "Servicio de seguridad del restaurante en marcha."
exec tail -f /dev/null