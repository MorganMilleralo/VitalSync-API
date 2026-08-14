const asyncHandler = require("../utils/asyncHandler");
const telemetryService = require("../services/telemetry.service");
const signosRepository = require("../repositories/signos.repository");
const { getIO } = require("../sockets/io");

const registrar = asyncHandler(async (req, res) => {
  const resultado = await telemetryService.procesarSignos(req.body);

  if (resultado.esCritico) {
    getIO().emit("alerta_medica", {
      paciente_id: req.body.paciente_id,
      ritmo_cardiaco: req.body.ritmo_cardiaco,
      nivel_oxigeno: req.body.nivel_oxigeno,
      alertas: resultado.alertas.map((a) => a.mensaje),
      fecha: new Date(),
    });
  }

  res.status(201).json({
    mensaje: "Signos vitales registrados correctamente",
    estado: resultado.estado,
    alertas: resultado.alertas,
    id_registro: resultado.idSignos,
  });
});

const historial = asyncHandler(async (req, res) => {
  const { pacienteId } = req.params;
  const signos = await signosRepository.historialPorPaciente(Number(pacienteId));
  res.status(200).json({ signos });
});

module.exports = { registrar, historial };
