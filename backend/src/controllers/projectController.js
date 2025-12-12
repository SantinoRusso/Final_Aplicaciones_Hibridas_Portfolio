// src/controllers/projectController.js
// Controladores para los proyectos estilo Trello. Incluyen CRUD básico y
// operaciones para invitar/eliminar miembros a un proyecto.

import Project from "../models/Project.js";
import User from "../models/User.js";
import Task from "../models/Task.js";
import Comment from "../models/Comment.js";

// Crear proyecto
export const createProject = async (req, res) => {
  try {
    const { name, description, status, dueDate } = req.body;
    if (!name) {
      return res.status(400).json({ ok: false, message: "El nombre del proyecto es obligatorio" });
    }
    const project = await Project.create({
      name,
      description,
      status: status || "pendiente",
      dueDate,
      owner: req.user.id,
      members: [],
    });
    return res.status(201).json({ ok: true, project });
  } catch (error) {
    console.error("Error en createProject:", error);
    return res.status(500).json({ ok: false, message: "Error al crear proyecto" });
  }
};

// Obtener proyectos del usuario (propietario o miembro)
export const getProjects = async (req, res) => {
  try {
    const userId = req.user.id;
    const projects = await Project.find({
      $or: [
        { owner: userId },
        { members: userId },
      ],
    })
      .populate("owner", "name email")
      .populate("members", "name email")
      .sort({ createdAt: -1 });
    return res.status(200).json({ ok: true, projects });
  } catch (error) {
    console.error("Error en getProjects:", error);
    return res.status(500).json({ ok: false, message: "Error al obtener proyectos" });
  }
};

// Obtener un proyecto por id (si el usuario es owner o miembro)
export const getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate("owner", "name email")
      .populate("members", "name email");
    if (!project) {
      return res.status(404).json({ ok: false, message: "Proyecto no encontrado" });
    }
    const userId = req.user.id.toString();
    if (project.owner.toString() !== userId && !project.members.some((m) => m._id.toString() === userId)) {
      return res.status(403).json({ ok: false, message: "No tienes acceso a este proyecto" });
    }
    return res.status(200).json({ ok: true, project });
  } catch (error) {
    console.error("Error en getProject:", error);
    return res.status(500).json({ ok: false, message: "Error al obtener proyecto" });
  }
};

// Actualizar proyecto (solo owner)
export const updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ ok: false, message: "Proyecto no encontrado" });
    }
    if (project.owner.toString() !== req.user.id) {
      return res.status(403).json({ ok: false, message: "No tienes permisos para editar este proyecto" });
    }
    const { name, description, status, dueDate } = req.body;
    if (name !== undefined) project.name = name;
    if (description !== undefined) project.description = description;
    if (status !== undefined) project.status = status;
    if (dueDate !== undefined) project.dueDate = dueDate;
    await project.save();
    return res.status(200).json({ ok: true, project });
  } catch (error) {
    console.error("Error en updateProject:", error);
    return res.status(500).json({ ok: false, message: "Error al actualizar proyecto" });
  }
};

// Eliminar proyecto (solo owner) y cascada tareas/comentarios
export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ ok: false, message: "Proyecto no encontrado" });
    }
    if (project.owner.toString() !== req.user.id) {
      return res.status(403).json({ ok: false, message: "No tienes permisos para eliminar este proyecto" });
    }
    await Task.deleteMany({ project: project._id });
    await Comment.deleteMany({ project: project._id });
    await project.deleteOne();
    return res.status(200).json({ ok: true, message: "Proyecto eliminado" });
  } catch (error) {
    console.error("Error en deleteProject:", error);
    return res.status(500).json({ ok: false, message: "Error al eliminar proyecto" });
  }
};

// Invitar usuario a proyecto (solo owner)
export const inviteUser = async (req, res) => {
  try {
    const { id } = req.params; // id proyecto
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ ok: false, message: "Debes proporcionar el email del usuario a invitar" });
    }
    const project = await Project.findById(id);
    if (!project) {
      return res.status(404).json({ ok: false, message: "Proyecto no encontrado" });
    }
    if (project.owner.toString() !== req.user.id) {
      return res.status(403).json({ ok: false, message: "No tienes permisos para invitar usuarios" });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ ok: false, message: "Usuario no encontrado" });
    }
    if (project.members.includes(user._id) || project.owner.toString() === user._id.toString()) {
      return res.status(400).json({ ok: false, message: "El usuario ya forma parte del proyecto" });
    }
    project.members.push(user._id);
    await project.save();
    return res.status(200).json({ ok: true, project });
  } catch (error) {
    console.error("Error en inviteUser:", error);
    return res.status(500).json({ ok: false, message: "Error al invitar usuario" });
  }
};

// Eliminar usuario de proyecto (solo owner)
export const removeUser = async (req, res) => {
  try {
    const { id } = req.params; // id proyecto
    const { userId } = req.body;
    const project = await Project.findById(id);
    if (!project) {
      return res.status(404).json({ ok: false, message: "Proyecto no encontrado" });
    }
    if (project.owner.toString() !== req.user.id) {
      return res.status(403).json({ ok: false, message: "No tienes permisos para eliminar usuarios" });
    }
    if (!project.members.includes(userId)) {
      return res.status(400).json({ ok: false, message: "El usuario no forma parte del proyecto" });
    }
    project.members = project.members.filter((m) => m.toString() !== userId);
    await project.save();
    return res.status(200).json({ ok: true, project });
  } catch (error) {
    console.error("Error en removeUser:", error);
    return res.status(500).json({ ok: false, message: "Error al eliminar usuario del proyecto" });
  }
};