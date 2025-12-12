// src/models/PortfolioProject.js
// Modelo para los proyectos del portafolio del sitio web. Estos
// proyectos se agrupan por secciones (categorías) y pueden
// asociarse a un cliente. Se utilizan para mostrar ejemplos
// de trabajos o proyectos realizados.

import mongoose from "mongoose";

const portfolioProjectSchema = new mongoose.Schema(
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
    technologies: [
      {
        type: String,
        trim: true,
      },
    ],
    link: {
      type: String,
      trim: true,
    },
    image: {
      type: String,
      trim: true,
    },
    section: {
      type: String,
      required: [true, "La sección del proyecto es obligatoria"],
      trim: true,
    },
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Client",
    },
  },
  {
    timestamps: true,
  }
);

const PortfolioProject = mongoose.model("PortfolioProject", portfolioProjectSchema);
export default PortfolioProject;