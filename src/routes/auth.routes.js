const express = require("express");
const rateLimit = require("express-rate-limit");
const validate = require("../middlewares/validate.middleware");
const { loginSchema } = require("../validators/auth.validator");
const authController = require("../controllers/auth.controller");

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Demasiados intentos de login, intenta más tarde" },
});

router.post("/login", loginLimiter, validate(loginSchema), authController.login);

module.exports = router;
