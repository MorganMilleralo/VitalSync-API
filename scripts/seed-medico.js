//admin miPassword123
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");
require("dotenv").config();

async function seed() {
  const [
    ,
    ,
    nombre = "Dra. Ana Torres",
    especialidad = "Cardiología",
    turno = "Mañana",
    usuario = "admin",
    password = "1234",
  ] = process.argv;

  const connection = await mysql.createConnection({
    host: "127.0.0.1",
    port: 3307,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
  });

  const password_hash = await bcrypt.hash(password, 10);

  await connection.query(
    "INSERT INTO medicos (nombre, especialidad, turno, usuario, password_hash) VALUES (?, ?, ?, ?, ?)",
    [nombre, especialidad, turno, usuario, password_hash]
  );

  console.log(`✓ Médico creado. usuario="${usuario}" password="${password}" (guárdala, el hash no se puede revertir)`);
  await connection.end();
}

seed().catch((err) => {
  console.error("X Error creando médico:", err.message);
  process.exit(1);
});
