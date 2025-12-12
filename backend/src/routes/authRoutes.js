// src/routes/authRoutes.js
// Rutas de autenticación: registro y login.

import { Router } from "express";
import { register, login } from "../controllers/authController.js";

const router = Router();

// Registrar
router.post("/register", register);

// Login
router.post("/login", login);

export default router;