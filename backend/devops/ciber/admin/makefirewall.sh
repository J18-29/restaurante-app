#!/usr/bin/env bash
set -euo pipefail

echo "Configurando reglas de cortafuegos (UFW) para el restaurante..."

ufw --force reset
ufw default deny incoming
ufw default allow outgoing

ufw allow 22/tcp comment 'SSH administracion restaurante'
ufw allow 80/tcp comment 'HTTP restaurante'
ufw allow 443/tcp comment 'HTTPS restaurante'
ufw allow 8080/tcp comment 'Nginx Proxy Restaurante'
ufw allow 8085/tcp comment 'Nginx Gestion Restaurante'
ufw allow 3010/tcp comment 'Node Gestion Restaurante'
ufw allow 16686/tcp comment 'Jaeger UI'
ufw allow 4317:4318/tcp comment 'Jaeger OTLP'

# ufw allow from 172.16.0.0/12 to any port 5432 proto tcp comment 'PostgreSQL interno restaurante'
# ufw allow from 172.16.0.0/12 to any port 3000:3010 proto tcp comment 'Microservicios internos restaurante'

ufw --force enable
ufw status verbose
ss -tulnp
