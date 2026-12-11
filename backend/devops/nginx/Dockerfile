FROM restaurante-base:latest

ENV RUTA=nginx

RUN apt-get update && apt-get install -yq --no-install-recommends \
    nginx \
    && rm -rf /var/lib/apt/lists/*

RUN mkdir -p /root/devops/nginx/admin
COPY ${RUTA}/admin /root/devops/nginx/admin

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
