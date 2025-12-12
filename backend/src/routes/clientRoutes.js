// src/routes/clientRoutes.js
// Define las rutas para gestionar clientes del portafolio.

import { Router } from "express";
import { protect } from "../controllers/authController.js";
import {
  getClients,
  getClient,
  createClient,
  updateClient,
  deleteClient,
} from "../controllers/clientController.js";

const router = Router();

// Listar clientes y crear
router.route("/")
  .get(getClients)
  .post(protect, createClient);

// CRUD de cliente específico
router.route("/:id")
  .get(getClient)
  .put(protect, updateClient)
  .delete(protect, deleteClient);

export default router;