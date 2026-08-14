# VitalSync API

VitalSync es un backend robusto de telemetría médica diseñado para procesar signos vitales en tiempo real, evaluarlos mediante un motor de reglas y emitir alertas críticas a sistemas conectados.

## Características Principales (Nivel Semi-Senior)

- **Arquitectura Limpia (Clean Architecture):** Separación clara en capas (Routes, Controllers, Services, Repositories).
- **Seguridad:** Autenticación con JWT, contraseñas encriptadas (Bcrypt), protección contra fuerza bruta (Rate Limit) y validación estricta de esquemas (Zod).
- **Motor de Reglas:** Lógica de negocio que detecta anomalías matemáticas en vivo (Taquicardia, Bradicardia, Hipoxemia).
- **Eventos en Tiempo Real:** WebSockets (`socket.io`) protegidos por token para empujar alertas críticas al instante al frontend.
- **Documentación Interactiva:** Integración nativa con Swagger / OpenAPI (`/api/docs`).
- **Testing & DevOps:** Contenedorización con Docker, tests automatizados (Jest + Supertest) y pipeline de Integración Continua (CI) con GitHub Actions.

## Stack Tecnológico

- **Core:** Node.js, Express.js
- **Base de Datos:** MySQL 8.0 (vía Docker Compose)
- **Tiempo Real:** Socket.io
- **Seguridad:** JSON Web Tokens (JWT), Bcryptjs, Helmet, Express-rate-limit
- **DevOps:** Jest, Docker, GitHub Actions

## Instalación y Uso Local

1. **Clonar el repositorio y preparar el entorno:**
   git clone [https://github.com/MorganMilleralo/VitalSync-API.git](https://github.com/MorganMilleralo/VitalSync-API.git)
   cd VitalSync-API
   npm install
   cp .env.example .env
