require("dotenv").config();
const mysql = require("mysql2/promise");

// Creamos un "pool" de conexiones (mucho más pro y eficiente para APIs)
const pool = mysql.createPool({
  host: "127.0.0.1",
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,
  port: 3307, // 👈 ¡LA MAGIA ESTÁ AQUÍ! Redirigimos a Docker
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Comprobamos la conexión apenas arranque el servidor
pool
  .getConnection()
  .then((conn) => {
    console.log("✅ Conexión exitosa a MySQL en Docker (Puerto 3307)");
    conn.release();
  })
  .catch((err) => {
    console.error("❌ Error conectando a la base de datos:", err.message);
  });

module.exports = pool;
