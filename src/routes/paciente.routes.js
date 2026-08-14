const express = require("express");
const verificarToken = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate.middleware");
const { crearPacienteSchema } = require("../validators/paciente.validator");
const pacienteController = require("../controllers/paciente.controller");

const router = express.Router();

// RUTA PROTEGIDA: REQUIERE TOKEN VÁLIDO
router.post("/", verificarToken, validate(crearPacienteSchema), pacienteController.crear);
router.get("/", verificarToken, pacienteController.listar);

module.exports = router;
