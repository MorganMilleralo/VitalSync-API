const { pool } = require("../config/db");

async function crear({ nombre, edad }) {
  const [resultado] = await pool.query(
    "INSERT INTO pacientes (nombre, edad) VALUES (?, ?)",
    [nombre, edad]
  );
  return resultado.insertId;
}

async function listar({ limit = 20, offset = 0 } = {}) {
  const [rows] = await pool.query(
    "SELECT * FROM pacientes ORDER BY id DESC LIMIT ? OFFSET ?",
    [limit, offset]
  );
  return rows;
}

async function obtenerPorId(id) {
  const [rows] = await pool.query("SELECT * FROM pacientes WHERE id = ?", [id]);
  return rows[0] || null;
}

module.exports = { crear, listar, obtenerPorId };
