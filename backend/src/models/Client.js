// src/models/Client.js
// Modelo para clientes del portafolio. Cada cliente tiene un nombre,
// una foto y una descripción. La relación con proyectos del portafolio
// se establece en la colección de PortfolioProject.

import mongoose from "mongoose";

const clientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "El nombre del cliente es obligatorio"],
      trim: true,
    },
    photo: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Client = mongoose.model("Client", clientSchema);
export default Client;