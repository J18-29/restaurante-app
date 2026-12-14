#!/usr/bin/env bash
set -euo pipefail

USUARIO="${USUARIO:-${1:-}}"
PASSWORD="${PASSWORD:-${2:-}}"
LOGS="${LOGS:-/var/log/makeusuario.log}"

if [ -z "${USUARIO}" ]; then
  echo "Error: debes indicar USUARIO (variable de entorno o primer argumento)." >&2
  exit 1
fi

mkdir -p "$(dirname "${LOGS}")"
touch "${LOGS}"

check_home() {
  if [ ! -d "/home/${USUARIO}" ]; then
    echo "El directorio /home/${USUARIO} no existe. Creando..." >> "${LOGS}"
    return 1
  else
    echo "El directorio /home/${USUARIO} ya existe." >> "${LOGS}"
    return 0
  fi
}

check_user() {
  if getent passwd "${USUARIO}" >/dev/null 2>&1; then
    echo "Usuario ${USUARIO} ya existe en /etc/passwd" >> "${LOGS}"
    return 0
  else
    echo "El usuario ${USUARIO} no existe en /etc/passwd" >> "${LOGS}"
    return 1
  fi
}

check_password() {
  printf '%s' "${PASSWORD}" | tr '[:space:]' '_'
}

newUser() {
  if check_user; then
    echo "El usuario ${USUARIO} ya existe" >> "${LOGS}"
    return 0
  fi

  if ! check_home; then
    useradd -m -d "/home/${USUARIO}" -s /bin/bash "${USUARIO}"
    echo "El usuario ${USUARIO} ha sido creado con éxito" >> "${LOGS}"
  else
    echo "El home ${USUARIO} ya existía; creando usuario..." >> "${LOGS}"
    useradd -d "/home/${USUARIO}" -s /bin/bash "${USUARIO}"
    chown -R "${USUARIO}:${USUARIO}" "/home/${USUARIO}"
    echo "El usuario ${USUARIO} ha sido creado con éxito" >> "${LOGS}"
  fi

  if [ -n "${PASSWORD}" ]; then
    PASSWD="$(check_password)"
    echo "${USUARIO}:${PASSWD}" | chpasswd
  fi

  printf 'Bienvenido %s a Caronte Sistemas S.A\n' "${USUARIO}" > "/home/${USUARIO}/bienvenido.txt"
  chown "${USUARIO}:${USUARIO}" "/home/${USUARIO}/bienvenido.txt"
}

newUser
