import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../api/api.js";
import { useAuth } from "../context/AuthContext.jsx";

/**
 * Página de detalle de un proyecto del portafolio. Muestra la
 * información completa del proyecto y, si el usuario está
 * autenticado, permite eliminarlo. La edición y creación de proyectos
 * se gestionan en otra pantalla (PortfolioEdit).
 */
const PortfolioDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProject = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get(`/portfolio/${id}`);
        setProject(res.data.project);
      } catch (err) {
        console.error(err);
        setError("Error al obtener el proyecto");
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [id]);

  const handleDelete = async () => {
    const confirm = window.confirm("¿Estás seguro de que deseas eliminar este proyecto?");
    if (!confirm) return;
    try {
      await api.delete(`/portfolio/${id}`);
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Error al eliminar el proyecto");
    }
  };

  if (loading) return <p style={{ padding: "1rem" }}>Cargando proyecto...</p>;
  if (error) return <p style={{ padding: "1rem", color: "red" }}>{error}</p>;
  if (!project) return <p style={{ padding: "1rem" }}>Proyecto no encontrado.</p>;

  return (
    <div style={{ padding: "1rem" }}>
      <Link to="/" style={{ color: "#0d6efd" }}>← Volver</Link>
      <h2 style={{ marginTop: "0.5rem" }}>{project.name}</h2>
      {project.image && (
        <img
          src={project.image}
          alt={project.name}
          style={{ width: "100%", maxWidth: "600px", height: "auto", borderRadius: "4px", marginTop: "0.5rem" }}
        />
      )}
      <p style={{ marginTop: "0.5rem" }}>{project.description}</p>
      <p>
        <strong>Sección:</strong> {project.section}
      </p>
      {project.technologies && project.technologies.length > 0 && (
        <p>
          <strong>Tecnologías:</strong> {project.technologies.join(", ")}
        </p>
      )}
      {project.link && (
        <p>
          <a href={project.link} target="_blank" rel="noopener noreferrer" style={{ color: "#0d6efd" }}>
            Ver repositorio
          </a>
        </p>
      )}
      {project.client && (
        <p>
          <strong>Cliente:</strong> {project.client.name}
        </p>
      )}
      {token && (
        <div style={{ marginTop: "1rem" }}>
          <Link to={`/portfolio/${id}/edit`} style={{ marginRight: "1rem", color: "#0d6efd" }}>
            Editar
          </Link>
          <button onClick={handleDelete} style={{ backgroundColor: "#dc3545", color: "#fff", border: "none", padding: "0.5rem 1rem", borderRadius: "4px", cursor: "pointer" }}>
            Eliminar
          </button>
        </div>
      )}
    </div>
  );
};

export default PortfolioDetail;