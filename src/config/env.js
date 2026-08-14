const { z } = require("zod");
require("dotenv").config();

const envSchema = z.object({
  PORT: z.string().default("3000"),
  MYSQL_HOST: z.string().default("127.0.0.1"),
  MYSQL_PORT: z.string().default("3307"),
  MYSQL_USER: z.string().min(1, "MYSQL_USER es obligatorio"),
  MYSQL_PASSWORD: z.string().min(1, "MYSQL_PASSWORD es obligatorio"),
  MYSQL_DATABASE: z.string().min(1, "MYSQL_DATABASE es obligatorio"),
  JWT_SECRET: z.string().min(16, "JWT_SECRET debe tener al menos 16 caracteres"),
  CORS_ORIGIN: z.string().default("http://127.0.0.1:5500"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("X Variables de entorno inválidas o faltantes:");
  console.error(parsed.error.flatten().fieldErrors);
  process.exit(1);
}

module.exports = parsed.data;
