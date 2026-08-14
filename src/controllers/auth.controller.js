const asyncHandler = require("../utils/asyncHandler");
const authService = require("../services/auth.service");

const login = asyncHandler(async (req, res) => {
  const resultado = await authService.login(req.body);
  res.status(200).json({ mensaje: "✓ Autenticación exitosa", ...resultado });
});

module.exports = { login };
