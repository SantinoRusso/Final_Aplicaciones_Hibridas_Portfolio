// src/controllers/commentController.js
// Controladores para comentarios en proyectos.

import Comment from "../models/Comment.js";
import Project from "../models/Project.js";

// Crear comentario en proyecto
export const createComment = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ ok: false, message: "El comentario no puede estar vacío" });
    }
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ ok: false, message: "Proyecto no encontrado" });
    }
    const userId = req.user.id;
    if (project.owner.toString() !== userId && !project.members.includes(userId)) {
      return res.status(403).json({ ok: false, message: "No tienes permisos para comentar este proyecto" });
    }
    const comment = await Comment.create({
      text,
      project: projectId,
      owner: userId,
    });
    return res.status(201).json({ ok: true, comment });
  } catch (error) {
    console.error("Error en createComment:", error);
    return res.status(500).json({ ok: false, message: "Error al crear comentario" });
  }
};

// Obtener comentarios de proyecto
export const getComments = async (req, res) => {
  try {
    const { projectId } = req.params;
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ ok: false, message: "Proyecto no encontrado" });
    }
    const userId = req.user.id;
    if (project.owner.toString() !== userId && !project.members.includes(userId)) {
      return res.status(403).json({ ok: false, message: "No tienes permisos para ver los comentarios" });
    }
    const comments = await Comment.find({ project: projectId })
      .populate("owner", "name email")
      .sort({ createdAt: -1 });
    return res.status(200).json({ ok: true, comments });
  } catch (error) {
    console.error("Error en getComments:", error);
    return res.status(500).json({ ok: false, message: "Error al obtener comentarios" });
  }
};

// Eliminar comentario (solo autor o owner del proyecto)
export const deleteComment = async (req, res) => {
  try {
    const { id } = req.params;
    const comment = await Comment.findById(id).populate("project");
    if (!comment) {
      return res.status(404).json({ ok: false, message: "Comentario no encontrado" });
    }
    const project = comment.project;
    const userId = req.user.id;
    if (comment.owner.toString() !== userId && project.owner.toString() !== userId) {
      return res.status(403).json({ ok: false, message: "No tienes permisos para eliminar este comentario" });
    }
    await comment.deleteOne();
    return res.status(200).json({ ok: true, message: "Comentario eliminado" });
  } catch (error) {
    console.error("Error en deleteComment:", error);
    return res.status(500).json({ ok: false, message: "Error al eliminar comentario" });
  }
};