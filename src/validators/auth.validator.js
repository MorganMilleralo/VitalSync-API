const { z } = require("zod");

const loginSchema = z.object({
  usuario: z.string().min(3, "El usuario debe tener al menos 3 caracteres"),
  password: z.string().min(4, "La contraseña debe tener al menos 4 caracteres"),
});

module.exports = { loginSchema };
