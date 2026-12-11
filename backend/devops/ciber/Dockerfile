FROM morgadoberruezo/imgbase:latest

ENV RUTA=ciber

# ufw: cortafuegos
# iproute2: proporciona el comando ss
RUN apt-get update && apt-get install -yq --no-install-recommends \
    ufw \
    iproute2 \
    && rm -rf /var/lib/apt/lists/*

RUN mkdir -p /root/devops/ciber/admin
COPY ${RUTA}/admin /root/devops/ciber/admin
RUN chmod u+x /root/devops/ciber/admin/start.sh \
    && chmod u+x /root/devops/ciber/admin/makefirewall.sh
RUN touch /root/ciberseguridad.txt \
    && echo "IMAGEN PARA GESTIONAR LA CIBERSEGURIDAD" >> /root/ciberseguridad.txt

USER root
ENTRYPOINT ["/root/devops/ciber/admin/start.sh"]
