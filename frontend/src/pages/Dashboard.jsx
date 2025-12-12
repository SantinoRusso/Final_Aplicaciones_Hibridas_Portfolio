import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api.js";
import { useAuth } from "../context/AuthContext.jsx";

/**
 * Página de panel (Dashboard). Muestra un listado de los proyectos del
 * usuario autenticado (propietario o miembro), permite crear nuevos
 * proyectos y editar o eliminar los existentes. También enlaza a la
 * pantalla de detalle de cada proyecto para gestionar tareas y
 * comentarios.
 */
const Dashboard = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newProject, setNewProject] = useState({
    name: "",
    description: "",
    status: "pendiente",
    dueDate: "",
  });
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({
    name: "",
    description: "",
    status: "pendiente",
    dueDate: "",
  });

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get("/projects");
        setProjects(res.data.projects);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Error al obtener los proyectos");
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError(null);
    if (!newProject.name.trim()) {
      setError("El nombre del proyecto es obligatorio");
      return;
    }
    try {
      const res = await api.post("/projects", newProject);
      setProjects([...projects, res.data.project]);
      setNewProject({ name: "", description: "", status: "pendiente", dueDate: "" });
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Error al crear el proyecto");
    }
  };

  const handleEditSave = async (id) => {
    setError(null);
    if (!editData.name.trim()) {
      setError("El nombre del proyecto es obligatorio");
      return;
    }
    try {
      const res = await api.put(`/projects/${id}`, editData);
      setProjects(projects.map((p) => (p._id === id ? res.data.project : p)));
      setEditId(null);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Error al actualizar el proyecto");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("¿Estás seguro de que deseas eliminar este proyecto?");
    if (!confirmDelete) return;
    try {
      await api.delete(`/projects/${id}`);
      setProjects(projects.filter((p) => p._id !== id));
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Error al eliminar el proyecto");
    }
  };

  return (
    <div style={{ maxWidth: "900px", margin: "2rem auto", padding: "0 1rem" }}>
      <h2 style={{ textAlign: "center" }}>Mis proyectos</h2>
      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
      {loading ? (
        <p>Cargando proyectos...</p>
      ) : (
        <>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "2rem" }}>
            <thead>
              <tr style={{ backgroundColor: "#f5f5f5" }}>
                <th style={{ border: "1px solid #ddd", padding: "8px" }}>Nombre</th>
                <th style={{ border: "1px solid #ddd", padding: "8px" }}>Estado</th>
                <th style={{ border: "1px solid #ddd", padding: "8px" }}>Fecha límite</th>
                <th style={{ border: "1px solid #ddd", padding: "8px" }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project._id}>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                    {editId === project._id ? (
                      <input
                        type="text"
                        value={editData.name}
                        onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                        style={{ width: "100%", padding: "0.25rem" }}
                      />
                    ) : (
                      <Link to={`/projects/${project._id}`}>{project.name}</Link>
                    )}
                  </td>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                    {editId === project._id ? (
                      <select
                        value={editData.status}
                        onChange={(e) => setEditData({ ...editData, status: e.target.value })}
                      >
                        <option value="pendiente">Pendiente</option>
                        <option value="en_progreso">En Progreso</option>
                        <option value="completado">Completado</option>
                      </select>
                    ) : (
                      project.status
                    )}
                  </td>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                    {editId === project._id ? (
                      <input
                        type="date"
                        value={editData.dueDate ? editData.dueDate.substring(0, 10) : ""}
                        onChange={(e) => setEditData({ ...editData, dueDate: e.target.value })}
                      />
                    ) : project.dueDate ? new Date(project.dueDate).toLocaleDateString() : "-"}
                  </td>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                    {editId === project._id ? (
                      <>
                        <button
                          onClick={() => handleEditSave(project._id)}
                          style={{ marginRight: "0.5rem" }}
                        >
                          Guardar
                        </button>
                        <button onClick={() => setEditId(null)}>Cancelar</button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => {
                            setEditId(project._id);
                            setEditData({
                              name: project.name,
                              description: project.description || "",
                              status: project.status,
                              dueDate: project.dueDate ? project.dueDate.substring(0, 10) : "",
                            });
                          }}
                          style={{ marginRight: "0.5rem" }}
                        >
                          Editar
                        </button>
                        <button onClick={() => handleDelete(project._id)}>Eliminar</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ borderTop: "1px solid #ddd", paddingTop: "1rem" }}>
            <h3>Nuevo proyecto</h3>
            <form onSubmit={handleCreate} style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              <input
                type="text"
                placeholder="Nombre"
                value={newProject.name}
                onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                style={{ flex: "1 1 200px", padding: "0.5rem" }}
              />
              <input
                type="text"
                placeholder="Descripción"
                value={newProject.description}
                onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                style={{ flex: "2 1 300px", padding: "0.5rem" }}
              />
              <select
                value={newProject.status}
                onChange={(e) => setNewProject({ ...newProject, status: e.target.value })}
                style={{ flex: "1 1 150px", padding: "0.5rem" }}
              >
                <option value="pendiente">Pendiente</option>
                <option value="en_progreso">En Progreso</option>
                <option value="completado">Completado</option>
              </select>
              <input
                type="date"
                value={newProject.dueDate}
                onChange={(e) => setNewProject({ ...newProject, dueDate: e.target.value })}
                style={{ flex: "1 1 150px", padding: "0.5rem" }}
              />
              <button type="submit" style={{ padding: "0.5rem 1rem" }}>
                Crear
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;