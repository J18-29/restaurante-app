#!/usr/bin/env bash
set -euo pipefail

echo "Configurando reglas de cortafuegos (UFW)..."

# Restablecer configuración previa
ufw --force reset

# Políticas por defecto: denegar tráfico entrante, permitir saliente
ufw default deny incoming
ufw default allow outgoing

# Reglas de acceso (ajusta los puertos según los servicios que exponga este nodo)
ufw allow 22/tcp comment 'SSH'
ufw allow 80/tcp comment 'HTTP'
ufw allow 443/tcp comment 'HTTPS'
ufw allow 8080/tcp comment 'Nginx Proxy Restaurante'

# Si gestiona tráfico interno hacia los microservicios o PostgreSQL en la red Docker:
# ufw allow from 172.16.0.0/12 to any port 3000:3005 proto tcp
# ufw allow from 172.16.0.0/12 to any port 5432 proto tcp

# Activar el cortafuegos sin pedir confirmación interactiva
ufw --force enable

# Mostrar el estado resultante y los puertos a la escucha
ufw status verbose
ss -tulnp
