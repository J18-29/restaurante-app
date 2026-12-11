FROM restaurante-base:latest

RUN apt-get update && apt-get install -yq --no-install-recommends \
    iproute2 \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /root/gestion/ciber
COPY scripts/check_gestion.sh ./check_gestion.sh
RUN chmod +x ./check_gestion.sh

CMD ["./check_gestion.sh"]
