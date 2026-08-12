const mysql = require("mysql2/promise");
require("dotenv").config();

async function inicializarBaseDeDatos() {
  try {
    console.log("⏳ Conectando a Docker para expandir la base de datos...");

    const connection = await mysql.createConnection({
      host: "127.0.0.1",
      port: 3307,
      user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD,
      database: process.env.MYSQL_DATABASE,
    });

    // 1. Tablas originales (Se mantienen intactas)
    await connection.query(`
            CREATE TABLE IF NOT EXISTS pacientes (
                id INT AUTO_INCREMENT PRIMARY KEY,
                nombre VARCHAR(100) NOT NULL,
                edad INT NOT NULL
            )
        `);

    await connection.query(`
            CREATE TABLE IF NOT EXISTS signos_vitales (
                id INT AUTO_INCREMENT PRIMARY KEY,
                paciente_id INT,
                ritmo_cardiaco INT,
                nivel_oxigeno INT,
                fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (paciente_id) REFERENCES pacientes(id)
            )
        `);

    // 2. NUEVAS TABLAS CORPORATIVAS 🔥

    await connection.query(`
            CREATE TABLE IF NOT EXISTS medicos (
                id INT AUTO_INCREMENT PRIMARY KEY,
                nombre VARCHAR(100) NOT NULL,
                especialidad VARCHAR(100) NOT NULL,
                turno VARCHAR(50) NOT NULL
            )
        `);
    console.log('✅ Tabla "medicos" verificada/creada exitosamente.');

    await connection.query(`
            CREATE TABLE IF NOT EXISTS alertas_generadas (
                id INT AUTO_INCREMENT PRIMARY KEY,
                paciente_id INT,
                tipo_alerta VARCHAR(100) NOT NULL,
                mensaje TEXT NOT NULL,
                fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (paciente_id) REFERENCES pacientes(id)
            )
        `);
    console.log('✅ Tabla "alertas_generadas" verificada/creada exitosamente.');

    console.log(
      "🚀 ¡Infraestructura de base de datos expandida a Nivel Corporativo!",
    );
    await connection.end();
  } catch (error) {
    console.error("❌ Hubo un error al crear las tablas:", error);
  }
}

inicializarBaseDeDatos();
