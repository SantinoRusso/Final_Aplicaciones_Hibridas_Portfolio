import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../api/api.js";
import { useAuth } from "../context/AuthContext.jsx";

/**
 * Página de detalle de un proyecto estilo Trello. Muestra la
 * información del proyecto, sus tareas, comentarios y miembros. Permite
 * crear tareas y comentarios, así como invitar o eliminar miembros si
 * el usuario es el propietario del proyecto.
 */
const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Estados para crear tareas
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskStatus, setTaskStatus] = useState("pendiente");

  // Estados para comentarios
  const [commentText, setCommentText] = useState("");

  // Estados para invitar usuarios
  const [inviteEmail, setInviteEmail] = useState("");

  const fetchAll = async () => {
    try {
      setLoading(true);
      const [pRes, tRes, cRes] = await Promise.all([
        api.get(`/projects/${id}`),
        api.get(`/projects/${id}/tasks`),
        api.get(`/projects/${id}/comments`),
      ]);
      setProject(pRes.data.project);
      setTasks(tRes.data.tasks || []);
      setComments(cRes.data.comments || []);
    } catch (err) {
      console.error(err);
      setError("Error al cargar el proyecto");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const formatDateTime = (value) => {
    if (!value) return "Sin fecha";
    const d = new Date(value);
    return d.toLocaleString("es-AR");
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    setError("");
    if (!taskTitle.trim()) {
      setError("El título de la tarea es obligatorio");
      return;
    }
    try {
      await api.post(`/projects/${id}/tasks`, {
        title: taskTitle,
        description: taskDescription,
        status: taskStatus,
      });
      setTaskTitle("");
      setTaskDescription("");
      setTaskStatus("pendiente");
      fetchAll();
    } catch (err) {
      console.error(err);
      setError("Error al crear la tarea");
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await api.delete(`/tasks/${taskId}`);
      fetchAll();
    } catch (err) {
      console.error(err);
      setError("Error al eliminar la tarea");
    }
  };

  const handleCreateComment = async (e) => {
    e.preventDefault();
    setError("");
    if (!commentText.trim()) {
      setError("El comentario no puede estar vacío");
      return;
    }
    try {
      await api.post(`/projects/${id}/comments`, { text: commentText });
      setCommentText("");
      fetchAll();
    } catch (err) {
      console.error(err);
      setError("Error al agregar el comentario");
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await api.delete(`/comments/${commentId}`);
      fetchAll();
    } catch (err) {
      console.error(err);
      setError("Error al eliminar el comentario");
    }
  };

  const handleDeleteProject = async () => {
    if (!window.confirm("¿Seguro que querés eliminar este proyecto?")) return;
    try {
      await api.delete(`/projects/${id}`);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError("Error al eliminar el proyecto");
    }
  };

  const handleInvite = async (e) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    try {
      await api.post(`/projects/${id}/invite`, { email: inviteEmail });
      setInviteEmail("");
      fetchAll();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Error al invitar usuario");
    }
  };

  const handleRemoveMember = async (memberId) => {
    if (!window.confirm("¿Seguro que deseas eliminar a este miembro del proyecto?")) return;
    try {
      await api.post(`/projects/${id}/remove`, { userId: memberId });
      fetchAll();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Error al eliminar miembro");
    }
  };

  if (loading) {
    return <p style={{ padding: "1rem" }}>Cargando proyecto...</p>;
  }
  if (!project) {
    return (
      <div style={{ padding: "1rem" }}>
        <p>Proyecto no encontrado.</p>
        <Link to="/dashboard" style={{ color: "#0d6efd" }}>Volver al panel</Link>
      </div>
    );
  }

  const isOwner = user && project.owner && project.owner._id === user.id;
  const isMember = user && project.members && project.members.some((m) => m._id === user.id);

  return (
    <div style={{ padding: "1rem" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2>{project.name}</h2>
          <p>{project.description}</p>
          <p>
            <strong>Estado:</strong> {project.status} &nbsp;|&nbsp;
            <strong>Fecha límite:</strong> {project.dueDate ? new Date(project.dueDate).toLocaleDateString() : "-"}
          </p>
        </div>
        {isOwner && (
          <button onClick={handleDeleteProject} style={{ backgroundColor: "#dc3545", color: "#fff", border: "none", padding: "0.5rem 1rem", borderRadius: "4px" }}>
            Eliminar proyecto
          </button>
        )}
      </header>

      {/* Sección de miembros */}
      <section style={{ marginTop: "1rem" }}>
        <h3>Miembros del proyecto</h3>
        <ul>
          {/* Owner siempre aparece en la lista */}
          {project.owner && (
            <li>
              {project.owner.name} (Propietario)
            </li>
          )}
          {project.members && project.members.length > 0 && (
            project.members.map((member) => (
              <li key={member._id}>
                {member.name}
                {isOwner && (
                  <button
                    onClick={() => handleRemoveMember(member._id)}
                    style={{ marginLeft: "0.5rem", backgroundColor: "#dc3545", color: "#fff", border: "none", padding: "0.2rem 0.5rem", borderRadius: "4px", fontSize: "0.8rem" }}
                  >
                    Eliminar
                  </button>
                )}
              </li>
            ))
          )}
        </ul>
        {isOwner && (
          <form onSubmit={handleInvite} style={{ marginTop: "0.5rem", display: "flex", gap: "0.5rem" }}>
            <input
              type="email"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              placeholder="Email del usuario"
              style={{ flex: "1", padding: "0.5rem" }}
              required
            />
            <button type="submit" style={{ padding: "0.5rem 1rem" }}>
              Invitar
            </button>
          </form>
        )}
      </section>

      {/* Tareas */}
      <section style={{ marginTop: "2rem" }}>
        <h3>Tareas</h3>
        <form onSubmit={handleCreateTask} style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1rem" }}>
          <input
            type="text"
            placeholder="Título de la tarea"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            style={{ flex: "1 1 200px", padding: "0.5rem" }}
          />
          <input
            type="text"
            placeholder="Descripción"
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
            style={{ flex: "2 1 300px", padding: "0.5rem" }}
          />
          <select
            value={taskStatus}
            onChange={(e) => setTaskStatus(e.target.value)}
            style={{ flex: "1 1 150px", padding: "0.5rem" }}
          >
            <option value="pendiente">Pendiente</option>
            <option value="en_progreso">En Progreso</option>
            <option value="completada">Completada</option>
          </select>
          <button type="submit" style={{ padding: "0.5rem 1rem" }}>Agregar</button>
        </form>
        {tasks.length === 0 ? (
          <p>No hay tareas aún.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {tasks.map((task) => (
              <li key={task._id} style={{ border: "1px solid #ddd", borderRadius: "4px", marginBottom: "0.5rem", padding: "0.5rem" }}>
                <strong>{task.title}</strong> - {task.status}
                <br />
                <small>{task.description}</small>
                <br />
                <small>Fecha límite: {formatDateTime(task.dueDate)}</small>
                <button
                  onClick={() => handleDeleteTask(task._id)}
                  style={{ marginLeft: "0.5rem", backgroundColor: "#dc3545", color: "#fff", border: "none", padding: "0.2rem 0.5rem", borderRadius: "4px", fontSize: "0.8rem" }}
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Comentarios */}
      <section style={{ marginTop: "2rem" }}>
        <h3>Comentarios</h3>
        <form onSubmit={handleCreateComment} style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1rem" }}>
          <input
            type="text"
            placeholder="Agregar comentario"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            style={{ flex: "1 1 400px", padding: "0.5rem" }}
          />
          <button type="submit" style={{ padding: "0.5rem 1rem" }}>Comentar</button>
        </form>
        {comments.length === 0 ? (
          <p>No hay comentarios aún.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {comments.map((comment) => (
              <li key={comment._id} style={{ border: "1px solid #ddd", borderRadius: "4px", marginBottom: "0.5rem", padding: "0.5rem" }}>
                <strong>{comment.owner?.name || "Usuario"}:</strong> {comment.text}
                <br />
                <small>{formatDateTime(comment.createdAt)}</small>
                <button
                  onClick={() => handleDeleteComment(comment._id)}
                  style={{ marginLeft: "0.5rem", backgroundColor: "#dc3545", color: "#fff", border: "none", padding: "0.2rem 0.5rem", borderRadius: "4px", fontSize: "0.8rem" }}
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
      {error && <p style={{ color: "red", marginTop: "1rem" }}>{error}</p>}
    </div>
  );
};

export default ProjectDetail;