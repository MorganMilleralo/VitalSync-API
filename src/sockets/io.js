const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");
const env = require("../config/env");

let io;

function initIO(server) {
  io = new Server(server, {
    cors: { origin: env.CORS_ORIGIN },
  });

  // EXIJE TOKEN JWT VÁLIDO PARA CONECTARSE
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error("No autorizado: falta token"));

    try {
      socket.usuario = jwt.verify(token, env.JWT_SECRET);
      next();
    } catch (error) {
      next(new Error("Token inválido"));
    }
  });

  io.on("connection", (socket) => {
    console.log(`Médico conectado a telemetría (id_medico: ${socket.usuario.id_medico})`);
    socket.on("disconnect", () => console.log("Cliente desconectado"));
  });

  return io;
}

function getIO() {
  if (!io) throw new Error("Socket.io no ha sido inicializado todavía");
  return io;
}

module.exports = { initIO, getIO };
