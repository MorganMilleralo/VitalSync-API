const { z } = require("zod");

const crearPacienteSchema = z.object({
  nombre: z.string().min(2).max(100),
  edad: z.number().int().min(0).max(120),
});

module.exports = { crearPacienteSchema };
