const AppError = require("../utils/AppError");

function errorHandler(err, req, res, next) {
  const esConocido = err instanceof AppError;
  const statusCode = esConocido ? err.statusCode : 500;

  if (!esConocido) {
    // BUG→LOGEAREMOS EL ERROR
    console.error("X Error no controlado:", err);
  }

  res.status(statusCode).json({
    error: esConocido ? err.message : "Error interno del servidor",
  });
}

module.exports = errorHandler;
