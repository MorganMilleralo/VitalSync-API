const express = require("express");
const verificarToken = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate.middleware");
const { registrarSignosSchema } = require("../validators/signos.validator");
const signosController = require("../controllers/signos.controller");

const router = express.Router();

router.post("/", verificarToken, validate(registrarSignosSchema), signosController.registrar);
router.get("/:pacienteId", verificarToken, signosController.historial);

module.exports = router;
