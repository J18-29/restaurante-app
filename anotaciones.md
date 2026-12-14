cat <<'EOF' >> ~/restaurante-app/anotaciones.md

## 1. Demostración git clone (sin tocar ~/restaurante-app)
cd /tmp
rm -rf demo-restaurante-app
git clone https://github.com/J18-29/restaurante-app.git demo-restaurante-app
ls -la demo-restaurante-app demo-restaurante-app/backend/dockerfiles demo-restaurante-app/backend/dockerfiles/nginx demo-restaurante-app/backend/dockerfiles/ciberseguridad

## 2. Ver contenedores
docker ps -a
docker network inspect restaurante-app_restaurante_net --format '{{range .Containers}}{{.Name}} -> {{.IPv4Address}} {{join .Aliases ", "}}{{"\n"}}{{end}}'

## 3. Ver trazas de Jaeger
docker ps --filter "name=jaeger"
docker logs --tail 100 $(docker ps -aq --filter "name=jaeger" | head -n 1)
EOF