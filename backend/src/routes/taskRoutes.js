// src/routes/taskRoutes.js
// Define las rutas para gestionar tareas dentro de proyectos.

import { Router } from "express";
import { protect } from "../controllers/authController.js";
import {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";

const router = Router();

// Crear tarea y obtener todas las tareas de un proyecto
router.post("/projects/:projectId/tasks", protect, createTask);
router.get("/projects/:projectId/tasks", protect, getTasks);

// Operaciones sobre una tarea específica
router.route("/tasks/:id")
  .get(protect, getTask)
  .put(protect, updateTask)
  .delete(protect, deleteTask);

export default router;