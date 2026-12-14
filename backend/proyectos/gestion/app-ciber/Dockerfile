FROM restaurante-base:latest

ENV DEBIAN_FRONTEND=noninteractive
ENV TZ=Europe/Madrid
ENV CIBER_DIR=/root/gestion/ciber

RUN apt-get update \
    && apt-get install -yq --no-install-recommends \
        iproute2 \
        iptables \
    && rm -rf /var/lib/apt/lists/*

WORKDIR ${CIBER_DIR}

COPY scripts/check_gestion.sh ./check_gestion.sh
RUN chmod +x ./check_gestion.sh

CMD ["./check_gestion.sh"]