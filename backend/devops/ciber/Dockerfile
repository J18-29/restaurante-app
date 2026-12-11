# Imagen base común del proyecto restaurante-app
FROM restaurante-base:latest

# Nombre del módulo dentro de backend/devops para copiar sus scripts de administración
ENV RUTA=ciber

# Instalar herramientas de red y cortafuegos para el entorno del restaurante:
# - ufw: gestión de reglas del cortafuegos
# - iproute2: utilidad ss para inspeccionar puertos y sockets activos
# - iptables: soporte de reglas de red/NAT en entornos Docker
RUN apt-get update && apt-get install -yq --no-install-recommends \
    ufw \
    iproute2 \
    iptables \
    && rm -rf /var/lib/apt/lists/*

# Crear directorio de administración y copiar los scripts de seguridad del restaurante
RUN mkdir -p /root/devops/ciber/admin
COPY ${RUTA}/admin /root/devops/ciber/admin

# Dar permisos de ejecución a start.sh y makefirewall.sh
RUN chmod u+x /root/devops/ciber/admin/start.sh \
    && chmod u+x /root/devops/ciber/admin/makefirewall.sh

# Registrar marca identificativa de la imagen de seguridad del restaurante
RUN echo "IMAGEN PARA GESTIONAR LA CIBERSEGURIDAD Y CORTAFUEGOS DEL RESTAURANTE" > /root/ciberseguridad.txt

# Ejecutar como root para poder administrar reglas de red/cortafuegos
USER root

# Arrancar el servicio de seguridad del restaurante al iniciar el contenedor
ENTRYPOINT ["/root/devops/ciber/admin/start.sh"]
