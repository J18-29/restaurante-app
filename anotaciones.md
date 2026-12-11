cat <<'EOF' >> ~/restaurante-app/anotaciones.md

## 1. Demostración git clone (sin tocar ~/restaurante-app)
cd /tmp
rm -rf demo-restaurante-app
git clone https://github.com/J18-29/restaurante-app.git demo-restaurante-app
ls -la demo-restaurante-app demo-restaurante-app/backend/dockerfiles demo-restaurante-app/backend/dockerfiles/nginx demo-restaurante-app/backend/dockerfiles/ciberseguridad

## 2. Arrancar contenedores y comprobar red / Nginx
cd ~/restaurante-app
docker ps -a
docker network inspect restaurante-app_restaurante_net --format '{{range .Containers}}{{.Name}} -> {{.IPv4Address}} {{join .Aliases ", "}}{{"\n"}}{{end}}'

# Si docker-compose v1 da KeyError: 'ContainerConfig' en ms-clientes:
# docker rm -f restaurante-ms-clientes
# docker run -d \
#   --name restaurante-ms-clientes \
#   --restart unless-stopped \
#   --env-file ./backend/.env \
#   -e PORT=3002 \
#   --network restaurante-app_restaurante_net \
#   --security-opt no-new-privileges:true \
#   --cap-drop ALL \
#   restaurante-ms-clientes:segura

docker start restaurante-nginx 2>/dev/null || docker restart restaurante-nginx
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8080/clientes

## 3. Iniciar sesión en Docker Hub y subir imágenes :segura (usuario: jml2007)
docker logout
docker login -u jml2007

for img in $(docker images --format "{{.Repository}}:{{.Tag}}" | grep -E "^restaurante-[^:]+:segura$"); do
  docker tag "$img" "jml2007/${img}"
  docker push "jml2007/${img}"
done

## 4. Comprobar persistencia en PostgreSQL (tabla public.users)
docker exec -i bb366fdc39e3_restaurante_postgres psql -U postgres -d restaurante_db -c "SELECT id, nombre, email, rol, created_at FROM public.users ORDER BY id DESC LIMIT 10;"

## 5. Subir cambios a GitHub y limpiar carpeta temporal de demostración
cd ~/restaurante-app
git add anotaciones.md
git commit -m "Actualizar anotaciones.md con comandos de demo, Docker Hub y arranque"
git push
rm -rf /tmp/demo-restaurante-app
EOF