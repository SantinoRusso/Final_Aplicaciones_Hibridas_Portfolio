import React, { useEffect, useState } from "react";
import api from "../api/api.js";
import { useAuth } from "../context/AuthContext.jsx";

/**
 * Página de clientes. Muestra un listado de los clientes del portafolio
 * y permite gestionarlos (crear, editar, eliminar) cuando el usuario
 * está autenticado. Para simplificar, la edición se gestiona en el
 * mismo formulario que la creación.
 */
const Clients = () => {
  const { token } = useAuth();
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({ name: "", photo: "", description: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchClients = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get("/clients");
      setClients(res.data.clients || []);
    } catch (err) {
      console.error(err);
      setError("Error al obtener los clientes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      if (editingId) {
        await api.put(`/clients/${editingId}`, form);
      } else {
        await api.post("/clients", form);
      }
      setForm({ name: "", photo: "", description: "" });
      setEditingId(null);
      fetchClients();
    } catch (err) {
      console.error(err);
      setError("Error al guardar el cliente");
    }
  };

  const handleEdit = (client) => {
    setEditingId(client._id);
    setForm({ name: client.name || "", photo: client.photo || "", description: client.description || "" });
  };

  const handleDelete = async (id) => {
    const confirm = window.confirm("¿Estás seguro de eliminar este cliente?");
    if (!confirm) return;
    try {
      await api.delete(`/clients/${id}`);
      fetchClients();
    } catch (err) {
      console.error(err);
      setError("Error al eliminar el cliente");
    }
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Clientes</h2>
      {loading ? (
        <p>Cargando clientes...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
          {clients.map((client) => (
            <div
              key={client._id}
              style={{ border: "1px solid #ddd", borderRadius: "4px", padding: "1rem", width: "250px", backgroundColor: "#fff" }}
            >
              {client.photo && (
                <img src={client.photo} alt={client.name} style={{ width: "100%", height: "120px", objectFit: "cover", borderRadius: "4px" }} />
              )}
              <h4 style={{ marginTop: "0.5rem" }}>{client.name}</h4>
              <p style={{ fontSize: "0.9rem", color: "#555" }}>{client.description}</p>
              {token && (
                <div style={{ marginTop: "0.5rem" }}>
                  <button onClick={() => handleEdit(client)} style={{ marginRight: "0.5rem", backgroundColor: "#ffc107", color: "#fff", border: "none", padding: "0.25rem 0.5rem", borderRadius: "4px", cursor: "pointer" }}>
                    Editar
                  </button>
                  <button onClick={() => handleDelete(client._id)} style={{ backgroundColor: "#dc3545", color: "#fff", border: "none", padding: "0.25rem 0.5rem", borderRadius: "4px", cursor: "pointer" }}>
                    Eliminar
                  </button>
                </div>
              )}
            </div>
          ))}
          {clients.length === 0 && <p>No se encontraron clientes.</p>}
        </div>
      )}
      {token && (
        <div style={{ marginTop: "2rem", maxWidth: "400px" }}>
          <h3>{editingId ? "Editar cliente" : "Nuevo cliente"}</h3>
          <form onSubmit={handleSubmit}>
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
              <label>URL de la foto:</label>
              <input
                type="text"
                name="photo"
                value={form.photo}
                onChange={handleChange}
                style={{ width: "100%", padding: "0.5rem" }}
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
            <button type="submit" style={{ padding: "0.5rem 1rem", backgroundColor: "#0d6efd", color: "#fff", border: "none", borderRadius: "4px" }}>
              {editingId ? "Guardar cambios" : "Crear cliente"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm({ name: "", photo: "", description: "" });
                }}
                style={{ marginLeft: "0.5rem", padding: "0.5rem 1rem", backgroundColor: "#6c757d", color: "#fff", border: "none", borderRadius: "4px" }}
              >
                Cancelar
              </button>
            )}
          </form>
        </div>
      )}
    </div>
  );
};

export default Clients;