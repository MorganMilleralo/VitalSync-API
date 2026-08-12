const jwt = require('jsonwebtoken');
require('dotenv').config();

function verificarToken(req, res, next) {
    // 1. Pedimos el token de la cabecera (header) de la petición
    const token = req.header('Authorization');

    // 2. Si no trae su gafete, lo rebotamos
    if (!token) {
        return res.status(401).json({ error: '🚨 Acceso denegado: ¡Se requiere un Token de seguridad!' });
    }

    try {
        // 3. Verificamos que el token sea auténtico con nuestra clave secreta
        // (Le quitamos la palabra "Bearer " que suele venir por defecto)
        const decodificado = jwt.verify(token.replace('Bearer ', ''), process.env.JWT_SECRET);
        
        req.usuario = decodificado; // Guardamos los datos de quien hizo la petición
        next(); // ¡Pásale, estás autorizado!
    } catch (error) {
        res.status(400).json({ error: '❌ Token inválido o ha expirado' });
    }
}

module.exports = verificarToken;