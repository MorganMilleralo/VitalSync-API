const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const env = require("./config/env");
const setupSwagger = require("./swagger");
const routes = require("./routes");
const errorHandler = require("./middlewares/error.middleware");

function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: env.CORS_ORIGIN }));
  app.use(express.json());

  setupSwagger(app);

  // ENDPOINT
  app.get("/health", (req, res) => res.status(200).json({ status: "ok" }));

  app.use("/api", routes);

  // CAPTURA ERRORES NO CONTROLADOS
  app.use(errorHandler);

  return app;
}

module.exports = createApp;
