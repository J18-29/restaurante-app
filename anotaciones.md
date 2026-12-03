//Arrancar la base de datos
mysql -u root -prootpassword lacasadelabuela

// Ver la base de datos en la terminal
docker exec -i abuela_db mysql -u root -prootpassword lacasadelabuela -e "Comando"

//Subir cambios al contenedor
docker compose up -d --build backend

//Id de cada uno
Del 1 al 16 Platos 
Del 17 al 25 Bebidas
Del 26 al 30 Postres