const { pool } = require("../config/db");

async function buscarPorUsuario(usuario) {
  const [rows] = await pool.query(
    "SELECT * FROM medicos WHERE usuario = ? LIMIT 1",
    [usuario]
  );
  return rows[0] || null;
}

async function crear({ nombre, especialidad, turno, usuario, password_hash }) {
  const [resultado] = await pool.query(
    "INSERT INTO medicos (nombre, especialidad, turno, usuario, password_hash) VALUES (?, ?, ?, ?, ?)",
    [nombre, especialidad, turno, usuario, password_hash]
  );
  return resultado.insertId;
}

module.exports = { buscarPorUsuario, crear };
