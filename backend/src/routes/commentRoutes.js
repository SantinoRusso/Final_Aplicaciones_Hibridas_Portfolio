// src/routes/commentRoutes.js
// Define las rutas para manejar comentarios de proyectos.

import { Router } from "express";
import { protect } from "../controllers/authController.js";
import {
  createComment,
  getComments,
  deleteComment,
} from "../controllers/commentController.js";

const router = Router();

// Crear comentario y obtener todos los comentarios de un proyecto
router.post("/projects/:projectId/comments", protect, createComment);
router.get("/projects/:projectId/comments", protect, getComments);

// Eliminar un comentario
router.delete("/comments/:id", protect, deleteComment);

export default router;