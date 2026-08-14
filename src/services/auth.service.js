const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const env = require("../config/env");
const AppError = require("../utils/AppError");
const medicoRepository = require("../repositories/medico.repository");

async function login({ usuario, password }) {
  const medico = await medicoRepository.buscarPorUsuario(usuario);

  if (!medico) {
    throw new AppError("X Credenciales incorrectas", 401);
  }

  const passwordValida = await bcrypt.compare(password, medico.password_hash);
  if (!passwordValida) {
    throw new AppError("X Credenciales incorrectas", 401);
  }

  const token = jwt.sign(
    { id_medico: medico.id, rol: "doctor" },
    env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  return { token, medico: { id: medico.id, nombre: medico.nombre } };
}

module.exports = { login };
