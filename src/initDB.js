require("dotenv").config();
const mysql = require("mysql2/promise");

async function inicializarBaseDeDatos() {
  try {
    // Hacemos una conexión temporal usando las variables de tu .env
    const conexion = await mysql.createConnection({
      host: "127.0.0.1",
      user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD,
      database: process.env.MYSQL_DATABASE,
      port: 3307,
    });

    console.log("⏳ Conectando a Docker para construir la base de datos...");

    // 1. Crear tabla de pacientes (Estructura principal)
    await conexion.execute(`
            CREATE TABLE IF NOT EXISTS pacientes (
                id INT AUTO_INCREMENT PRIMARY KEY,
                nombre VARCHAR(100) NOT NULL,
                edad INT,
                fecha_ingreso TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
    console.log('✅ Tabla "pacientes" creada exitosamente.');

    // 2. Crear tabla de signos vitales (El historial médico de la API)
    await conexion.execute(`
            CREATE TABLE IF NOT EXISTS signos_vitales (
                id INT AUTO_INCREMENT PRIMARY KEY,
                paciente_id INT NOT NULL,
                ritmo_cardiaco INT NOT NULL,
                nivel_oxigeno INT NOT NULL,
                fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (paciente_id) REFERENCES pacientes(id) ON DELETE CASCADE
            );
        `);
    console.log('✅ Tabla "signos_vitales" creada exitosamente.');

    console.log("🚀 ¡Infraestructura lista! Ya puedes cerrar este script.");

    // Cerramos la conexión para que no se quede colgada la terminal
    await conexion.end();
    process.exit(0);
  } catch (error) {
    console.error("❌ Hubo un error al crear las tablas:", error);
    process.exit(1);
  }
}

inicializarBaseDeDatos();
