const { z } = require("zod");

const registrarSignosSchema = z.object({
  paciente_id: z.number().int().positive(),
  ritmo_cardiaco: z.number().int().min(0).max(300),
  nivel_oxigeno: z.number().int().min(0).max(100),
});

module.exports = { registrarSignosSchema };
