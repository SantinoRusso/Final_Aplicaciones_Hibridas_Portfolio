import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api.js";

// Secciones disponibles para la temática de Desarrollo Web
// Definir las secciones del portafolio. Se eliminaron las secciones de
// "Full Stack" y "DevOps" a petición del usuario y se añadió la
// categoría combinada "UX/UI" para agrupar proyectos de diseño de
// experiencia de usuario.
const SECTIONS = ["Frontend", "Backend", "UX/UI"];

/**
 * Página de portafolio con estilo landing. Muestra un encabezado hero,
 * pestañas para secciones y una grilla de proyectos para la sección
 * activa. Utiliza clases CSS definidas globalmente para armonizar con
 * la estética general del sitio.
 */
const Portfolio = () => {
  const [activeSection, setActiveSection] = useState(SECTIONS[0]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get("/portfolio", { params: { section: activeSection } });
        setProjects(res.data.projects || []);
      } catch (err) {
        console.error(err);
        setError("Error al cargar los proyectos del portafolio");
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, [activeSection]);

  return (
    <div className="app-main">
      <section className="portfolio-hero">
        <div className="portfolio-kicker">Portafolio · Desarrollo Web</div>
        <h1 className="portfolio-title">Mis proyectos digitales.</h1>
        <p className="portfolio-subtitle">
          Sitios, aplicaciones y experiencias diseñadas para resolver cosas concretas:
          vender más, explicar mejor, o simplemente hacer que la marca se vea mucho más
          profesional.
        </p>
        {/* Nota aclaratoria sobre el contexto académico de los proyectos */}
        <p style={{ fontSize: "0.75rem", color: "#6b7280", marginTop: "0.4rem" }}>
          *La mayoria de estos proyectos son ficticios y fueron creados únicamente para el examen final.*
        </p>
        <div className="portfolio-tabs">
          {SECTIONS.map((section) => (
            <button
              key={section}
              type="button"
              className={
                "tab-pill" + (section === activeSection ? " tab-pill-active" : "")
              }
              onClick={() => setActiveSection(section)}
            >
              {section}
            </button>
          ))}
        </div>
      </section>
      {loading ? (
        <p className="portfolio-empty">Cargando proyectos...</p>
      ) : error ? (
        <p className="portfolio-empty" style={{ color: "#b91c1c" }}>{error}</p>
      ) : projects.length === 0 ? (
        <p className="portfolio-empty">
          No hay proyectos para esta categoría todavía. Iniciá sesión para cargar tus
          trabajos desde el panel.
        </p>
      ) : (
        <div className="portfolio-grid">
          {projects.map((project) => (
            <article key={project._id} className="card-project">
              <div className="card-project-header">
                <div>
                  <h2 className="card-project-title">{project.name}</h2>
                  {project.client && project.client.name && (
                    <span style={{ fontSize: "0.8rem", color: "#6b7280" }}>
                      para {project.client.name}
                    </span>
                  )}
                </div>
                <span className="badge-section">
                  {project.section || activeSection}
                </span>
              </div>
              {project.description && (
                <p className="card-project-description">
                  {project.description.length > 120
                    ? project.description.slice(0, 117) + "..."
                    : project.description}
                </p>
              )}
              <div className="card-project-footer">
                {project.technologies && project.technologies.length > 0 && (
                  <span className="pill-tech">
                    <span className="pill-tech-dot" />
                    {project.technologies.slice(0, 3).join(" · ")}
                  </span>
                )}
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="link-mini"
                    >
                      Ver repo ↗
                    </a>
                  )}
                  <Link to={`/portfolio/${project._id}`} className="link-mini">
                    Detalle
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default Portfolio;