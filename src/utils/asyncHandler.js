// AGRUPA LOS ERRORES DE LAS RUTAS ASÍNCRONAS PARA QUE SE UNAN AL CENTRAL
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
