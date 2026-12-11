# Imagen base común del proyecto restaurante-app
FROM restaurante-base:latest

# Módulo de base de datos PostgreSQL del restaurante
ENV RUTA=postgres

# Instalar servidor y cliente PostgreSQL para datos de comandas, clientes, productos y gestión
RUN apt-get update && apt-get install -yq --no-install-recommends \
    postgresql \
    postgresql-client \
    && rm -rf /var/lib/apt/lists/*

# Copiar scripts de administración de PostgreSQL y dar permisos de ejecución
RUN mkdir -p /root/devops/postgres/admin
COPY ${RUTA}/admin /root/devops/postgres/admin
RUN chmod -R u+x /root/devops/postgres/admin/*.sh 2>/dev/null || true

# Puerto estándar de PostgreSQL en la red del restaurante
EXPOSE 5432
