// src/controllers/portfolioController.js
// Controladores para los proyectos de portafolio utilizados en el
// sitio web temático. Permiten operar sobre proyectos categorizados
// por sección y asociados opcionalmente a un cliente.

import PortfolioProject from "../models/PortfolioProject.js";
import Client from "../models/Client.js";

// Obtener todos los proyectos del portafolio con filtros opcionales
export const getPortfolioProjects = async (req, res) => {
  try {
    const { section, tech, clientId } = req.query;
    const filter = {};
    if (section) {
      filter.section = section;
    }
    if (tech) {
      // Permitir filtrar por tecnología (coincidencia parcial)
      filter.technologies = { $regex: tech, $options: "i" };
    }
    if (clientId) {
      filter.client = clientId;
    }
    const projects = await PortfolioProject.find(filter)
      .populate("client", "name photo description")
      .sort({ createdAt: -1 });
    return res.status(200).json({ ok: true, projects });
  } catch (error) {
    console.error("Error en getPortfolioProjects:", error);
    return res.status(500).json({ ok: false, message: "Error al obtener proyectos del portafolio" });
  }
};

// Crear un proyecto de portafolio
export const createPortfolioProject = async (req, res) => {
  try {
    const { name, description, technologies, link, image, section, client } = req.body;
    if (!name || !section) {
      return res.status(400).json({ ok: false, message: "El nombre y la sección son obligatorios" });
    }
    const project = await PortfolioProject.create({
      name,
      description,
      technologies: Array.isArray(technologies) ? technologies : technologies ? [technologies] : [],
      link,
      image,
      section,
      client,
    });
    return res.status(201).json({ ok: true, project });
  } catch (error) {
    console.error("Error en createPortfolioProject:", error);
    return res.status(500).json({ ok: false, message: "Error al crear proyecto del portafolio" });
  }
};

// Obtener un proyecto del portafolio por ID
export const getPortfolioProject = async (req, res) => {
  try {
    const { id } = req.params;
    const project = await PortfolioProject.findById(id).populate("client", "name photo description");
    if (!project) {
      return res.status(404).json({ ok: false, message: "Proyecto no encontrado" });
    }
    return res.status(200).json({ ok: true, project });
  } catch (error) {
    console.error("Error en getPortfolioProject:", error);
    return res.status(500).json({ ok: false, message: "Error al obtener proyecto del portafolio" });
  }
};

// Actualizar un proyecto de portafolio
export const updatePortfolioProject = async (req, res) => {
  try {
    const { id } = req.params;
    const project = await PortfolioProject.findById(id);
    if (!project) {
      return res.status(404).json({ ok: false, message: "Proyecto no encontrado" });
    }
    const { name, description, technologies, link, image, section, client } = req.body;
    if (name !== undefined) project.name = name;
    if (description !== undefined) project.description = description;
    if (technologies !== undefined) {
      project.technologies = Array.isArray(technologies) ? technologies : [technologies];
    }
    if (link !== undefined) project.link = link;
    if (image !== undefined) project.image = image;
    if (section !== undefined) project.section = section;
    if (client !== undefined) project.client = client;
    await project.save();
    return res.status(200).json({ ok: true, project });
  } catch (error) {
    console.error("Error en updatePortfolioProject:", error);
    return res.status(500).json({ ok: false, message: "Error al actualizar proyecto del portafolio" });
  }
};

// Eliminar un proyecto de portafolio
export const deletePortfolioProject = async (req, res) => {
  try {
    const { id } = req.params;
    const project = await PortfolioProject.findById(id);
    if (!project) {
      return res.status(404).json({ ok: false, message: "Proyecto no encontrado" });
    }
    await project.deleteOne();
    return res.status(200).json({ ok: true, message: "Proyecto eliminado" });
  } catch (error) {
    console.error("Error en deletePortfolioProject:", error);
    return res.status(500).json({ ok: false, message: "Error al eliminar proyecto del portafolio" });
  }
};