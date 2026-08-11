# VitalSync API

VitalSync es un backend robusto de telemetría médica diseñado para procesar signos vitales en tiempo real, evaluarlos mediante un motor de reglas y emitir alertas críticas a sistemas conectados.

## Tecnologías Core

- **Node.js & Express:** Arquitectura RESTful.
- **MySQL & Docker:** Infraestructura aislada y persistencia de datos.
- **Socket.io (WebSockets):** Emisión de alertas médicas en tiempo real.
- **Infraestructura como Código:** Script de auto-construcción de base de datos.

## Características del MVP

1. **Ingesta de Datos:** Recepción constante de JSON biométrico.
2. **Motor de Reglas:** Lógica matemática que detecta anomalías (Bradicardia, Taquicardia, Hipoxemia).
3. **Alertas Push:** Envío instantáneo de notificaciones a clientes conectados al detectar rangos críticos.
