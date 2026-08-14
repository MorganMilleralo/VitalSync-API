const { pool } = require("../config/db");

async function registrar(connection, { paciente_id, tipo_alerta, mensaje }) {
  const [resultado] = await connection.query(
    "INSERT INTO alertas_generadas (paciente_id, tipo_alerta, mensaje) VALUES (?, ?, ?)",
    [paciente_id, tipo_alerta, mensaje]
  );
  return resultado.insertId;
}

async function listar({ limit = 50, offset = 0 } = {}) {
  const [rows] = await pool.query(
    "SELECT * FROM alertas_generadas ORDER BY fecha DESC LIMIT ? OFFSET ?",
    [limit, offset]
  );
  return rows;
}

module.exports = { registrar, listar };
