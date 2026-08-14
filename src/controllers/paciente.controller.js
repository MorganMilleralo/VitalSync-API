const asyncHandler = require("../utils/asyncHandler");
const pacienteService = require("../services/paciente.service");

const crear = asyncHandler(async (req, res) => {
  const paciente = await pacienteService.registrarPaciente(req.body);
  res.status(201).json({ mensaje: "Paciente registrado", paciente });
});

const listar = asyncHandler(async (req, res) => {
  const { limit, offset } = req.query;
  const pacientes = await pacienteService.listarPacientes({
    limit: Number(limit) || 20,
    offset: Number(offset) || 0,
  });
  res.status(200).json({ pacientes });
});

module.exports = { crear, listar };
