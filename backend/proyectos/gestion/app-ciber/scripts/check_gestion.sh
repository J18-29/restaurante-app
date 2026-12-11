#!/usr/bin/env bash
set -euo pipefail

echo "Comprobacion de red y puertos en modulo de gestion..."
ss -tulnp || true
