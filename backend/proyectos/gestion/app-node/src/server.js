const http = require("http");

const port = process.env.PORT || 3010;

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok", servicio: "app-node" }));
    return;
  }

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({
    modulo: "gestion",
    servicio: "app-node",
    ruta: req.url,
    timestamp: new Date().toISOString()
  }));
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Servicio gestion app-node escuchando en el puerto ${port}`);
});
