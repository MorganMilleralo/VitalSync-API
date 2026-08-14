const http = require("http");
const createApp = require("./app");
const { initIO } = require("./sockets/io");
const { checkConnection } = require("./config/db");
const env = require("./config/env");

async function start() {
  try {
    await checkConnection();
    console.log("✓ Conexión exitosa a MySQL en Docker (Puerto " + env.MYSQL_PORT + ")");
  } catch (error) {
    console.error("X Error de conexión a la BD:", error.message);
    process.exit(1); 
  }

  const app = createApp();
  const server = http.createServer(app);
  initIO(server);

  const PORT = env.PORT || 3000;
  server.listen(PORT, () => {
    console.log(`✓ Servidor inicializado en http://localhost:${PORT}`);
    console.log("WebSockets activos y esperando conexiones...");
  });

  process.on("SIGTERM", () => {
    console.log("X SIGTERM recibido, cerrando servidor con gracia...");
    server.close(() => process.exit(0));
  });
}

start();
