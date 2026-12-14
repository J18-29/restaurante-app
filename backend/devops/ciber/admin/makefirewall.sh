#!/usr/bin/env bash
set -euo pipefail

make_firewall() {
  LOGS="${LOGS:-/root/devops/logs/logs.txt}"
  mkdir -p "$(dirname "$LOGS")"
  touch "$LOGS"

  echo "Configurando firewall en el contenedor..." >> "$LOGS"

  if ! command -v iptables >/dev/null 2>&1; then
    apt-get update -qq
    DEBIAN_FRONTEND=noninteractive apt-get install -y -qq --no-install-recommends iptables
    rm -rf /var/lib/apt/lists/*
  fi

  # Limpiar reglas anteriores de INPUT
  iptables -F INPUT

  # Permitir tráfico local (loopback) y conexiones establecidas/relacionadas
  iptables -A INPUT -i lo -j ACCEPT
  iptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT

  # Permitir SSH (22) y HTTP (80)
  iptables -A INPUT -p tcp --dport 22 -j ACCEPT
  iptables -A INPUT -p tcp --dport 80 -j ACCEPT

  # Política por defecto: descartar el resto de tráfico entrante
  iptables -P INPUT DROP

  echo "Firewall configurado correctamente (SSH 22, HTTP 80)" >> "$LOGS"
}

make_firewall
