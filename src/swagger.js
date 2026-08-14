const swaggerUi = require("swagger-ui-express");

const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "VitalSync API",
    version: "1.1.0",
    description:
      "Documentación interactiva de la API de Telemetría Médica y Alertas en Tiempo Real.",
  },
  servers: [{ url: "http://localhost:3000" }],
  components: {
    securitySchemes: {
      bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
    },
  },
  paths: {
    "/api/login": {
      post: {
        summary: "Autenticación para Médicos",
        tags: ["Seguridad"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  usuario: { type: "string", example: "admin" },
                  password: { type: "string", example: "1234" },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Token generado exitosamente" },
          401: { description: "Credenciales inválidas" },
          429: { description: "Demasiados intentos, intenta más tarde" },
        },
      },
    },
    "/api/pacientes": {
      post: {
        summary: "Registrar paciente (Protegido)",
        tags: ["Pacientes"],
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  nombre: { type: "string", example: "Juan Pérez" },
                  edad: { type: "integer", example: 45 },
                },
              },
            },
          },
        },
        responses: { 201: { description: "Paciente registrado" } },
      },
      get: {
        summary: "Listar pacientes (Protegido)",
        tags: ["Pacientes"],
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "limit", in: "query", schema: { type: "integer", example: 20 } },
          { name: "offset", in: "query", schema: { type: "integer", example: 0 } },
        ],
        responses: { 200: { description: "Listado de pacientes" } },
      },
    },
    "/api/signos": {
      post: {
        summary: "Ingesta de Signos Vitales (Protegido)",
        tags: ["Telemetría"],
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  paciente_id: { type: "integer", example: 1 },
                  ritmo_cardiaco: { type: "integer", example: 105 },
                  nivel_oxigeno: { type: "integer", example: 88 },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Datos guardados y evaluados por el motor de reglas" },
          401: { description: "Falta Token de seguridad" },
        },
      },
    },
    "/api/signos/{pacienteId}": {
      get: {
        summary: "Historial de signos vitales de un paciente (Protegido)",
        tags: ["Telemetría"],
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "pacienteId", in: "path", required: true, schema: { type: "integer" } },
        ],
        responses: { 200: { description: "Historial de signos vitales" } },
      },
    },
  },
};

const setupSwagger = (app) => {
  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
  console.log("Documentación Swagger lista en http://localhost:3000/api/docs");
};

module.exports = setupSwagger;
