// src/controllers/taskController.js
// Controladores para tareas. Permiten crear, listar, obtener,
// actualizar y eliminar tareas dentro de proyectos.

import Task from "../models/Task.js";
import Project from "../models/Project.js";

// Crear una tarea bajo un proyecto
export const createTask = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { title, description, status, dueDate } = req.body;
    if (!title) {
      return res.status(400).json({ ok: false, message: "El título de la tarea es obligatorio" });
    }
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ ok: false, message: "Proyecto no encontrado" });
    }
    const userId = req.user.id;
    // Solo owner o miembros pueden crear tareas
    if (project.owner.toString() !== userId && !project.members.includes(userId)) {
      return res.status(403).json({ ok: false, message: "No tienes permisos para crear tareas en este proyecto" });
    }
    const task = await Task.create({
      title,
      description,
      status: status || "pendiente",
      dueDate,
      project: projectId,
      owner: userId,
    });
    return res.status(201).json({ ok: true, task });
  } catch (error) {
    console.error("Error en createTask:", error);
    return res.status(500).json({ ok: false, message: "Error al crear tarea" });
  }
};

// Obtener tareas de un proyecto
export const getTasks = async (req, res) => {
  try {
    const { projectId } = req.params;
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ ok: false, message: "Proyecto no encontrado" });
    }
    const userId = req.user.id;
    if (project.owner.toString() !== userId && !project.members.includes(userId)) {
      return res.status(403).json({ ok: false, message: "No tienes permisos para ver las tareas de este proyecto" });
    }
    const tasks = await Task.find({ project: projectId }).sort({ createdAt: -1 });
    return res.status(200).json({ ok: true, tasks });
  } catch (error) {
    console.error("Error en getTasks:", error);
    return res.status(500).json({ ok: false, message: "Error al obtener tareas" });
  }
};

// Obtener una tarea
export const getTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findById(id).populate("project");
    if (!task) {
      return res.status(404).json({ ok: false, message: "Tarea no encontrada" });
    }
    const project = task.project;
    const userId = req.user.id;
    if (project.owner.toString() !== userId && !project.members.includes(userId)) {
      return res.status(403).json({ ok: false, message: "No tienes permisos para ver esta tarea" });
    }
    return res.status(200).json({ ok: true, task });
  } catch (error) {
    console.error("Error en getTask:", error);
    return res.status(500).json({ ok: false, message: "Error al obtener tarea" });
  }
};

// Actualizar tarea
export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findById(id).populate("project");
    if (!task) {
      return res.status(404).json({ ok: false, message: "Tarea no encontrada" });
    }
    const project = task.project;
    const userId = req.user.id;
    if (project.owner.toString() !== userId && !project.members.includes(userId) && task.owner.toString() !== userId) {
      return res.status(403).json({ ok: false, message: "No tienes permisos para editar esta tarea" });
    }
    const { title, description, status, dueDate } = req.body;
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (status !== undefined) task.status = status;
    if (dueDate !== undefined) task.dueDate = dueDate;
    await task.save();
    return res.status(200).json({ ok: true, task });
  } catch (error) {
    console.error("Error en updateTask:", error);
    return res.status(500).json({ ok: false, message: "Error al actualizar tarea" });
  }
};

// Eliminar tarea
export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findById(id).populate("project");
    if (!task) {
      return res.status(404).json({ ok: false, message: "Tarea no encontrada" });
    }
    const project = task.project;
    const userId = req.user.id;
    if (project.owner.toString() !== userId && !project.members.includes(userId) && task.owner.toString() !== userId) {
      return res.status(403).json({ ok: false, message: "No tienes permisos para eliminar esta tarea" });
    }
    await task.deleteOne();
    return res.status(200).json({ ok: true, message: "Tarea eliminada" });
  } catch (error) {
    console.error("Error en deleteTask:", error);
    return res.status(500).json({ ok: false, message: "Error al eliminar tarea" });
  }
};