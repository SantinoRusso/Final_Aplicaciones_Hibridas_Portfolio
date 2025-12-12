// src/index.js
// Punto de entrada de la API
// Configura y levanta el servidor Express, conecta a la base de datos
// y monta todas las rutas de la aplicación.

import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import { protect } from "./controllers/authController.js";
// Rutas
import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";
import portfolioRoutes from "./routes/portfolioRoutes.js";
import clientRoutes from "./routes/clientRoutes.js";

dotenv.config();

// Conectar a MongoDB
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => {
  res.json({ ok: true, message: "API del proyecto final funcionando" });
});

// Rutas de autenticación (registro, login)
app.use("/api/auth", authRoutes);

// Rutas de gestión de proyectos (estilo Trello)
app.use("/api/projects", projectRoutes);
// Tareas y comentarios utilizan prefijos dentro de sus propias rutas
app.use("/api", taskRoutes);
app.use("/api", commentRoutes);

// Rutas de portafolio (proyectos categorizados)
app.use("/api/portfolio", portfolioRoutes);

// Rutas de clientes
app.use("/api/clients", clientRoutes);

// Middleware global de error simple
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ ok: false, message: err.message || "Error interno del servidor" });
});

// Levantar servidor
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`✅ Backend escuchando en http://localhost:${PORT}`);
});