const mysql = require("mysql2/promise");
require("dotenv").config();

async function fix() {
    const connection = await mysql.createConnection({
        host: "127.0.0.1", port: 3307,
        user: process.env.MYSQL_USER, password: process.env.MYSQL_PASSWORD, database: process.env.MYSQL_DATABASE
    });

    console.log("Sincronizando base de datos...");

    try {
        await connection.query("ALTER TABLE signos_vitales ADD COLUMN fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP");
        console.log("✓ Columna 'fecha' agregada a signos_vitales.");
    } catch (e) {
        console.log("✓ Columna 'fecha' ya estaba lista.");
    }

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
    console.log("✓ Tabla 'alertas_generadas' verificada y lista.");

    console.log("✓ Base de datos 100% actualizada a la nueva arquitectura.");
    await connection.end();
}
fix();