# Imagen base común del proyecto restaurante-app
FROM restaurante-base:latest

# Módulo de runtime Node.js para microservicios y gestión del restaurante
ENV RUTA=node

# Instalar Node.js y npm para ejecutar los servicios del restaurante
RUN apt-get update && apt-get install -yq --no-install-recommends \
    nodejs \
    npm \
    && rm -rf /var/lib/apt/lists/*

# Copiar scripts de administración de Node y dar permisos de ejecución
RUN mkdir -p /root/devops/node/admin
COPY ${RUTA}/admin /root/devops/node/admin
RUN chmod -R u+x /root/devops/node/admin/*.sh 2>/dev/null || true

# Directorio de trabajo de la aplicación dentro del contenedor
WORKDIR /app
