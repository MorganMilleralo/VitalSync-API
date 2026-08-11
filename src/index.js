require('dotenv').config();
const express = require('express');
const http = require('http'); // 👈 NUEVO: Requerido para crear el túnel de WebSockets
const { Server } = require('socket.io'); // 👈 NUEVO: Importamos la librería
const pool = require('./db');

const app = express();
// 👈 NUEVO: Envolvemos Express en un servidor HTTP
const server = http.createServer(app); 
// 👈 NUEVO: Inicializamos el motor de WebSockets permitiendo conexiones de cualquier lado (CORS)
const io = new Server(server, { cors: { origin: '*' } }); 

const PORT = 3000;
app.use(express.json());

// --- 📡 WEBSOCKETS: ESCUCHANDO CONEXIONES ---
io.on('connection', (socket) => {
    console.log(`🟢 Nuevo dashboard médico conectado (ID: ${socket.id})`);
    
    socket.on('disconnect', () => {
        console.log(`🔴 Dashboard desconectado`);
    });
});

// --- RUTAS REST API ---
app.get('/', (req, res) => {
    res.send('<h1>🏥 Bienvenido a VitalSync-API</h1><p>Usa <code>/api/health</code> para revisar el estado.</p>');
});

app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'success', message: '🚀 VitalSync-API está viva' });
});

app.post('/api/pacientes', async (req, res) => {
    try {
        const { nombre, edad } = req.body;
        if (!nombre || !edad) return res.status(400).json({ error: 'Faltan datos' });

        const [resultado] = await pool.execute(
            'INSERT INTO pacientes (nombre, edad) VALUES (?, ?)',
            [nombre, edad]
        );
        res.status(201).json({ status: 'success', paciente_id: resultado.insertId });
    } catch (error) {
        res.status(500).json({ error: 'Error al registrar paciente' });
    }
});

app.post('/api/signos', async (req, res) => {
    try {
        const { paciente_id, ritmo_cardiaco, nivel_oxigeno } = req.body;
        if (!paciente_id || !ritmo_cardiaco || !nivel_oxigeno) {
            return res.status(400).json({ error: 'Faltan datos médicos' });
        }

        let estado = 'Estable';
        let alertas = [];

        if (nivel_oxigeno < 90) { estado = 'Crítico 🚨'; alertas.push('Hipoxemia'); }
        if (ritmo_cardiaco < 50) { estado = 'Crítico 🚨'; alertas.push('Bradicardia'); }
        else if (ritmo_cardiaco > 120) { estado = 'Crítico 🚨'; alertas.push('Taquicardia'); }

        const [resultado] = await pool.execute(
            'INSERT INTO signos_vitales (paciente_id, ritmo_cardiaco, nivel_oxigeno) VALUES (?, ?, ?)',
            [paciente_id, ritmo_cardiaco, nivel_oxigeno]
        );

        // 📢 NUEVO: SI EL MOTOR DETECTA ESTADO CRÍTICO, DISPARAMOS LA ALERTA POR WEBSOCKET
        if (estado === 'Crítico 🚨') {
            io.emit('alerta_medica', {
                paciente_id,
                ritmo_cardiaco,
                nivel_oxigeno,
                alertas,
                mensaje: `⚠️ EMERGENCIA: Paciente ${paciente_id} requiere atención inmediata.`
            });
            console.log(`⚠️ ALERTA EMITIDA EN TIEMPO REAL PARA EL PACIENTE ${paciente_id}`);
        }

        res.status(201).json({ status: 'success', diagnostico: estado });
    } catch (error) {
        res.status(500).json({ error: 'Fallo en el servidor' });
    }
});

// 👈 OJO: Ahora encendemos "server" en lugar de "app"
server.listen(PORT, () => {
    console.log(`🚀 Servidor inicializado en http://localhost:${PORT}`);
    console.log(`📡 WebSockets activos y esperando conexiones...`);
});