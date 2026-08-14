const { pool } = require("../config/db");

async function registrar(connection, { paciente_id, ritmo_cardiaco, nivel_oxigeno }) {
  const [resultado] = await connection.query(
    "INSERT INTO signos_vitales (paciente_id, ritmo_cardiaco, nivel_oxigeno) VALUES (?, ?, ?)",
    [paciente_id, ritmo_cardiaco, nivel_oxigeno]
  );
  return resultado.insertId;
}

async function historialPorPaciente(pacienteId, { limit = 50, offset = 0 } = {}) {
  const [rows] = await pool.query(
    "SELECT * FROM signos_vitales WHERE paciente_id = ? ORDER BY fecha DESC LIMIT ? OFFSET ?",
    [pacienteId, limit, offset]
  );
  return rows;
}

module.exports = { registrar, historialPorPaciente };
