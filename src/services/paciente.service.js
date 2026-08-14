const pacienteRepository = require("../repositories/paciente.repository");

async function registrarPaciente(datos) {
  const id = await pacienteRepository.crear(datos);
  return { id, ...datos };
}

async function listarPacientes(opciones) {
  return pacienteRepository.listar(opciones);
}

module.exports = { registrarPaciente, listarPacientes };
