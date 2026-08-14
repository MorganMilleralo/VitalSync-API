const mysql = require("mysql2/promise");
require("dotenv").config();

async function columnaExiste(connection, tabla, columna) {
  const [rows] = await connection.query(
    `SELECT COUNT(*) AS total FROM information_schema.COLUMNS
     WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND COLUMN_NAME = ?`,
    [process.env.MYSQL_DATABASE, tabla, columna]
  );
  return rows[0].total > 0;
}

async function migrar() {
  const connection = await mysql.createConnection({
    host: "127.0.0.1",
    port: 3307,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
  });

  console.log("Migrando tabla 'medicos'...");

  if (!(await columnaExiste(connection, "medicos", "usuario"))) {
    await connection.query("ALTER TABLE medicos ADD COLUMN usuario VARCHAR(50) UNIQUE AFTER nombre");
    console.log("✓ Columna 'usuario' agregada.");
  } else {
    console.log("→  Columna 'usuario' ya existía, se omite.");
  }

  if (!(await columnaExiste(connection, "medicos", "password_hash"))) {
    await connection.query("ALTER TABLE medicos ADD COLUMN password_hash VARCHAR(255)");
    console.log("✓ Columna 'password_hash' agregada.");
  } else {
    console.log("→  Columna 'password_hash' ya existía, se omite.");
  }

  console.log("✓ Migración completada.");
  await connection.end();
}

migrar().catch((err) => {
  console.error("X Error en la migración:", err);
  process.exit(1);
});
