const jwt = require("jsonwebtoken");
const env = require("../config/env");
const AppError = require("../utils/AppError");

function verificarToken(req, res, next) {
  const header = req.header("Authorization");

  if (!header) {
    return next(new AppError("X Acceso denegado: ¡se requiere un Token de seguridad!", 401));
  }

  try {
    const token = header.replace("Bearer ", "");
    req.usuario = jwt.verify(token, env.JWT_SECRET);
    next();
  } catch (error) {
    next(new AppError("X Token inválido o ha expirado", 401));
  }
}

module.exports = verificarToken;
