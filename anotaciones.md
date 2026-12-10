cat <<'EOF' >> anotaciones.md

## Demostración git clone (sin tocar ~/restaurante-app)
cd /tmp
rm -rf demo-restaurante-app
git clone https://github.com/J18-29/restaurante-app.git demo-restaurante-app
ls -la demo-restaurante-app

## Comprobar persistencia en PostgreSQL del servidor (tabla public.users)
docker exec -i bb366fdc39e3_restaurante_postgres psql -U postgres -d restaurante_db -c "SELECT id, nombre, email, rol, created_at FROM public.users ORDER BY id DESC LIMIT 10;"

## Comprobar estado de contenedores y red Nginx
docker ps
docker network inspect restaurante-app_restaurante_net --format '{{range .Containers}}{{.Name}} -> {{.IPv4Address}} {{join .Aliases ", "}}{{"\n"}}{{end}}'

## Subir anotaciones.md a GitHub y limpiar carpeta temporal
cd ~/restaurante-app
git add anotaciones.md
git commit -m "Actualizar anotaciones.md con comandos de demostración"
git push
rm -rf /tmp/demo-restaurante-app
EOF