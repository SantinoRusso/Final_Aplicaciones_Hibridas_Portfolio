// src/models/Project.js
// Modelo de proyecto para la sección estilo Trello. Cada proyecto
// pertenece a un usuario (owner) y puede tener múltiples miembros,
// tareas y comentarios asociados.

import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "El nombre del proyecto es obligatorio"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ["pendiente", "en_progreso", "completado"],
      default: "pendiente",
    },
    dueDate: {
      type: Date,
    },
    // Propietario del proyecto
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // Miembros invitados al proyecto
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Project = mongoose.model("Project", projectSchema);
export default Project;