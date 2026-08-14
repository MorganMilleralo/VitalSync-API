const { pool } = require("../config/db");
const signosRepository = require("../repositories/signos.repository");
const alertaRepository = require("../repositories/alerta.repository");
//MOTOR DE REGLAS
function evaluarReglas({ ritmo_cardiaco, nivel_oxigeno }) {
  const alertas = [];

  if (ritmo_cardiaco > 100) {
    alertas.push({ tipo: "Taquicardia", mensaje: "¡Taquicardia detectada!" });
  }
  if (ritmo_cardiaco < 60) {
    alertas.push({ tipo: "Bradicardia", mensaje: "¡Bradicardia detectada!" });
  }
  if (nivel_oxigeno < 90) {
    alertas.push({ tipo: "Hipoxemia", mensaje: "¡Hipoxemia detectada!" });
  }

  return {
    estado: alertas.length > 0 ? "Crítico 🚨" : "Estable ✅",
    alertas,
  };
}

// GUARDA LOS SIGNOS EN UNA TRANSACCIÓN
async function procesarSignos({ paciente_id, ritmo_cardiaco, nivel_oxigeno }) {
  const { estado, alertas } = evaluarReglas({ ritmo_cardiaco, nivel_oxigeno });

  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const idSignos = await signosRepository.registrar(connection, {
      paciente_id,
      ritmo_cardiaco,
      nivel_oxigeno,
    });

    const alertasGuardadas = [];
    for (const alerta of alertas) {
      const idAlerta = await alertaRepository.registrar(connection, {
        paciente_id,
        tipo_alerta: alerta.tipo,
        mensaje: alerta.mensaje,
      });
      alertasGuardadas.push({ id: idAlerta, ...alerta });
    }

    await connection.commit();

    return {
      idSignos,
      estado,
      alertas: alertasGuardadas,
      esCritico: alertas.length > 0,
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

module.exports = { evaluarReglas, procesarSignos };
