# Imagen base común del proyecto restaurante-app
FROM restaurante-base:latest

# Módulo de proxy inverso / servidor web Nginx del restaurante
ENV RUTA=nginx

# Instalar Nginx para servir/enrutar el tráfico web del restaurante y gestión
RUN apt-get update && apt-get install -yq --no-install-recommends \
    nginx \
    && rm -rf /var/lib/apt/lists/*

# Copiar scripts de administración de Nginx y dar permisos de ejecución
RUN mkdir -p /root/devops/nginx/admin
COPY ${RUTA}/admin /root/devops/nginx/admin
RUN chmod -R u+x /root/devops/nginx/admin/*.sh 2>/dev/null || true

# Puerto HTTP interno de Nginx (mapeado al exterior en compose / despliegue)
EXPOSE 80

# Mantener Nginx en primer plano para que el contenedor siga activo
CMD ["nginx", "-g", "daemon off;"]
