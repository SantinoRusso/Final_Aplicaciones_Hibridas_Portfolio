// src/routes/projectRoutes.js
// Define las rutas para gestionar proyectos (estilo Trello).

import { Router } from "express";
import { protect } from "../controllers/authController.js";
import {
  createProject,
  getProjects,
  getProject,
  updateProject,
  deleteProject,
  inviteUser,
  removeUser,
} from "../controllers/projectController.js";

const router = Router();

// Ruta principal: crear y listar proyectos
router.route("/")
  .post(protect, createProject)
  .get(protect, getProjects);

// CRUD de un proyecto específico
router.route("/:id")
  .get(protect, getProject)
  .put(protect, updateProject)
  .delete(protect, deleteProject);

// Invitar y eliminar usuarios del proyecto
router.post("/:id/invite", protect, inviteUser);
router.post("/:id/remove", protect, removeUser);

export default router;