#!/usr/bin/env bash
# Modo estricto:
# -e: sale si algún comando falla
# -u: falla si se usa una variable no definida
# -o pipefail: si falla cualquier comando de una tubería (|), propaga el error
set -euo pipefail

# Obtiene los parámetros desde variables de entorno o, si no existen, desde argumentos posicionales
USUARIO="${USUARIO:-${1:-}}"
PASSWORD="${PASSWORD:-${2:-}}"
# Ruta del archivo de registro; usa /var/log/makeusuario.log si no se especifica otra
LOGS="${LOGS:-/var/log/makeusuario.log}"

# Valida que se haya proporcionado un nombre de usuario obligatorio
if [ -z "${USUARIO}" ]; then
  echo "Error: debes indicar USUARIO (variable de entorno o primer argumento)." >&2
  exit 1
fi

# Asegura que exista el directorio padre del log y crea/actualiza el archivo de registro
mkdir -p "$(dirname "${LOGS}")"
touch "${LOGS}"

# Comprueba si existe el directorio personal del usuario y registra el resultado en el log
check_home() {
  if [ ! -d "/home/${USUARIO}" ]; then
    echo "El directorio /home/${USUARIO} no existe. Creando..." >> "${LOGS}"
    return 1
  else
    echo "El directorio /home/${USUARIO} ya existe." >> "${LOGS}"
    return 0
  fi
}

# Comprueba si el usuario ya existe en la base de datos de usuarios del sistema
check_user() {
  if getent passwd "${USUARIO}" >/dev/null 2>&1; then
    echo "Usuario ${USUARIO} ya existe en /etc/passwd" >> "${LOGS}"
    return 0
  else
    echo "El usuario ${USUARIO} no existe en /etc/passwd" >> "${LOGS}"
    return 1
  fi
}

# Reemplaza cualquier carácter de espacio en blanco de la contraseña por '_'
check_password() {
  printf '%s' "${PASSWORD}" | tr '[:space:]' '_'
}

# Flujo principal de creación del usuario, contraseña y archivo de bienvenida
newUser() {
  # Si el usuario ya existe, no hace cambios adicionales y termina correctamente
  if check_user; then
    echo "El usuario ${USUARIO} ya existe" >> "${LOGS}"
    return 0
  fi

  # Crea el usuario con o sin crear el directorio home según exista previamente
  if ! check_home; then
    useradd -m -d "/home/${USUARIO}" -s /bin/bash "${USUARIO}"
    echo "El usuario ${USUARIO} ha sido creado con éxito" >> "${LOGS}"
  else
    echo "El home ${USUARIO} ya existía; creando usuario..." >> "${LOGS}"
    useradd -d "/home/${USUARIO}" -s /bin/bash "${USUARIO}"
    # Reasigna la propiedad del home existente al nuevo usuario y su grupo principal
    chown -R "${USUARIO}:${USUARIO}" "/home/${USUARIO}"
    echo "El usuario ${USUARIO} ha sido creado con éxito" >> "${LOGS}"
  fi

  # Si se indicó contraseña, la normaliza y la asigna mediante chpasswd
  if [ -n "${PASSWORD}" ]; then
    PASSWD="$(check_password)"
    echo "${USUARIO}:${PASSWD}" | chpasswd
  fi

  # Genera el archivo de bienvenida en el directorio home y ajusta su propietario
  printf 'Bienvenido %s a Caronte Sistemas S.A\n' "${USUARIO}" > "/home/${USUARIO}/bienvenido.txt"
  chown "${USUARIO}:${USUARIO}" "/home/${USUARIO}/bienvenido.txt"
}

# Ejecuta la creación del usuario al cargar/correr el script
newUser