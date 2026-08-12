const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
require("dotenv").config();
const mysql = require("mysql2/promise");

// 🔐 Importamos a nuestro guardia de seguridad
const jwt = require("jsonwebtoken");
const verificarToken = require("./auth");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

app.use(cors());
app.use(express.json());
const setupSwagger = require("./swagger");
setupSwagger(app);

// 💾 Conexión a Base de Datos
const pool = mysql.createPool({
  host: "127.0.0.1",
  port: 3307,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,
});

pool
  .getConnection()
  .then(() =>
    console.log("✅ Conexión exitosa a MySQL en Docker (Puerto 3307)"),
  )
  .catch((err) => console.error("❌ Error de conexión a la BD:", err));

// ==========================================
// 🏥 RUTAS DE LA API
// ==========================================

// 1. 🔑 RUTA DE LOGIN (Para obtener la llave)
app.post("/api/login", (req, res) => {
  const { usuario, password } = req.body;
  if (usuario === "admin" && password === "1234") {
    // Generamos el gafete virtual válido por 1 hora
    const token = jwt.sign(
      { id_medico: 1, rol: "doctor" },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );
    res.status(200).json({ mensaje: "✅ Autenticación exitosa", token: token });
  } else {
    res.status(401).json({ error: "❌ Credenciales incorrectas" });
  }
});

// 2. 📝 RUTA DE PACIENTES (Libre)
app.post("/api/pacientes", async (req, res) => {
  try {
    const { nombre, edad } = req.body;
    const [resultado] = await pool.query(
      "INSERT INTO pacientes (nombre, edad) VALUES (?, ?)",
      [nombre, edad],
    );
    res
      .status(201)
      .json({ mensaje: "Paciente registrado", id: resultado.insertId });
  } catch (error) {
    res.status(500).json({ error: "Error al registrar paciente" });
  }
});

// 3. 🛡️ INGESTA DE TELEMETRÍA (Protegida por JWT)
app.post("/api/signos", verificarToken, async (req, res) => {
  try {
    const { paciente_id, ritmo_cardiaco, nivel_oxigeno } = req.body;

    let estado = "Estable ✅";
    let mensaje_alerta = "";

    // 🧠 Motor de Reglas Médicas
    if (ritmo_cardiaco > 100 || nivel_oxigeno < 90) {
      estado = "Crítico 🚨";
      if (ritmo_cardiaco > 100) mensaje_alerta += "¡Taquicardia detectada! ";
      if (nivel_oxigeno < 90) mensaje_alerta += "¡Hipoxemia detectada! ";

      // ⚡ Disparar evento WebSocket
      io.emit("alerta_medica", {
        paciente_id,
        ritmo_cardiaco,
        nivel_oxigeno,
        alerta: mensaje_alerta,
        fecha: new Date(),
      });
    }

    // 💾 Guardar en BD
    const [resultado] = await pool.query(
      "INSERT INTO signos_vitales (paciente_id, ritmo_cardiaco, nivel_oxigeno) VALUES (?, ?, ?)",
      [paciente_id, ritmo_cardiaco, nivel_oxigeno],
    );

    res.status(201).json({
      mensaje: "Signos vitales registrados correctamente",
      estado: estado,
      detalles: mensaje_alerta || "Paciente dentro de los parámetros normales",
      id_registro: resultado.insertId,
    });
  } catch (error) {
    console.error("❌ Error al procesar signos vitales:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

// ==========================================
// 📡 WEBSOCKETS Y SERVIDOR
// ==========================================
io.on("connection", (socket) => {
  console.log("🩺 Un cliente se ha conectado a la telemetría");
  socket.on("disconnect", () => {
    console.log("👋 Cliente desconectado");
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 Servidor inicializado en http://localhost:${PORT}`);
  console.log(`📡 WebSockets activos y esperando conexiones...`);
});
