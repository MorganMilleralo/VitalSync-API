# version node
FROM node:18-alpine

# se crea la carpeta
WORKDIR /app

# copiamos archivos y sus dependencias
COPY package*.json ./
RUN npm ci --only=production

# copiamos el resto de la app
COPY src/ ./src/

# puerto 3000 para la api
EXPOSE 3000

# Docker revisará cada 30s si la api sigue viva
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/health || exit 1

# arranca la app
CMD ["npm", "start"]