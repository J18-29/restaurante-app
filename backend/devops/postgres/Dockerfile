FROM restaurante-base:latest

ENV RUTA=postgres

RUN apt-get update && apt-get install -yq --no-install-recommends \
    postgresql \
    postgresql-client \
    && rm -rf /var/lib/apt/lists/*

RUN mkdir -p /root/devops/postgres/admin
COPY ${RUTA}/admin /root/devops/postgres/admin

EXPOSE 5432
