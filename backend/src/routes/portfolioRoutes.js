// src/routes/portfolioRoutes.js
// Define las rutas para los proyectos de portafolio.

import { Router } from "express";
import { protect } from "../controllers/authController.js";
import {
  getPortfolioProjects,
  createPortfolioProject,
  getPortfolioProject,
  updatePortfolioProject,
  deletePortfolioProject,
} from "../controllers/portfolioController.js";

const router = Router();

// Obtener proyectos (con filtros) y crear nuevo proyecto
router.route("/")
  .get(getPortfolioProjects)
  .post(protect, createPortfolioProject);

// CRUD sobre un proyecto específico
router.route("/:id")
  .get(getPortfolioProject)
  .put(protect, updatePortfolioProject)
  .delete(protect, deletePortfolioProject);

export default router;