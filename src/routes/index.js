const express = require("express");
const authRoutes = require("./auth.routes");
const pacienteRoutes = require("./paciente.routes");
const signosRoutes = require("./signos.routes");

const router = express.Router();

router.use("/", authRoutes);            // /api/login
router.use("/pacientes", pacienteRoutes); // /api/pacientes
router.use("/signos", signosRoutes);      // /api/signos

module.exports = router;
