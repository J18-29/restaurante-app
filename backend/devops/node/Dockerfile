FROM restaurante-base:latest

ENV RUTA=node

RUN apt-get update && apt-get install -yq --no-install-recommends \
    nodejs \
    npm \
    && rm -rf /var/lib/apt/lists/*

RUN mkdir -p /root/devops/node/admin
COPY ${RUTA}/admin /root/devops/node/admin

WORKDIR /app
