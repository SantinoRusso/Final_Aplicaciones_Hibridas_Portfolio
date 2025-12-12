import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api.js";

// Mismas secciones que en la página de listado. Se han eliminado las
// categorías "Full Stack" y "DevOps" y se ha añadido la categoría
// "UX/UI" para agrupar proyectos de diseño.
const SECTIONS = ["Frontend", "Backend", "UX/UI"];

/**
 * Página para crear o editar un proyecto del portafolio. Se utiliza para
 * administrar los proyectos desde la interfaz. Cuando se pasa un ID
 * en la URL, se carga el proyecto para edición. En caso contrario,
 * se asume que se está creando un nuevo proyecto.
 */
const PortfolioEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({
    name: "",
    description: "",
    technologies: "",
    link: "",
    image: "",
    section: SECTIONS[0],
    client: "",
  });

  // Cargar datos si estamos en modo edición
  useEffect(() => {
    if (isEdit) {
      const fetchProject = async () => {
        setLoading(true);
        try {
          const res = await api.get(`/portfolio/${id}`);
          const project = res.data.project;
          setForm({
            name: project.name || "",
            description: project.description || "",
            technologies: project.technologies ? project.technologies.join(", ") : "",
            link: project.link || "",
            image: project.image || "",
            section: project.section || SECTIONS[0],
            client: project.client?._id || "",
          });
        } catch (err) {
          console.error(err);
          setError("Error al cargar el proyecto");
        } finally {
          setLoading(false);
        }
      };
      fetchProject();
    } else {
      setLoading(false);
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      // Preparar lista de tecnologías (separadas por coma)
      const technologiesArr = form.technologies
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t);
      const payload = {
        ...form,
        technologies: technologiesArr,
        client: form.client || undefined,
      };
      if (isEdit) {
        await api.put(`/portfolio/${id}`, payload);
      } else {
        await api.post("/portfolio", payload);
      }
      navigate("/");
    } catch (err) {
      console.error(err);
      setError("Error al guardar el proyecto");
    }
  };

  if (loading) return <p style={{ padding: "1rem" }}>Cargando...</p>;
  return (
    <div style={{ padding: "1rem" }}>
      <h2>{isEdit ? "Editar proyecto" : "Nuevo proyecto"}</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit} style={{ maxWidth: "600px" }}>
        <div style={{ marginBottom: "0.5rem" }}>
          <label>Nombre:</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            style={{ width: "100%", padding: "0.5rem" }}
            required
          />
        </div>
        <div style={{ marginBottom: "0.5rem" }}>
          <label>Descripción:</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            style={{ width: "100%", padding: "0.5rem" }}
          />
        </div>
        <div style={{ marginBottom: "0.5rem" }}>
          <label>Tecnologías (separadas por coma):</label>
          <input
            type="text"
            name="technologies"
            value={form.technologies}
            onChange={handleChange}
            style={{ width: "100%", padding: "0.5rem" }}
          />
        </div>
        <div style={{ marginBottom: "0.5rem" }}>
          <label>Link al repositorio:</label>
          <input
            type="text"
            name="link"
            value={form.link}
            onChange={handleChange}
            style={{ width: "100%", padding: "0.5rem" }}
          />
        </div>
        <div style={{ marginBottom: "0.5rem" }}>
          <label>URL de la imagen:</label>
          <input
            type="text"
            name="image"
            value={form.image}
            onChange={handleChange}
            style={{ width: "100%", padding: "0.5rem" }}
          />
        </div>
        <div style={{ marginBottom: "0.5rem" }}>
          <label>Sección:</label>
          <select name="section" value={form.section} onChange={handleChange} style={{ width: "100%", padding: "0.5rem" }}>
            {SECTIONS.map((sec) => (
              <option key={sec} value={sec}>
                {sec}
              </option>
            ))}
          </select>
        </div>
        <div style={{ marginBottom: "0.5rem" }}>
          <label>ID del cliente (opcional):</label>
          <input
            type="text"
            name="client"
            value={form.client}
            onChange={handleChange}
            style={{ width: "100%", padding: "0.5rem" }}
          />
        </div>
        <button type="submit" style={{ padding: "0.5rem 1rem", backgroundColor: "#0d6efd", color: "#fff", border: "none", borderRadius: "4px" }}>
          {isEdit ? "Guardar cambios" : "Crear proyecto"}
        </button>
      </form>
    </div>
  );
};

export default PortfolioEdit;