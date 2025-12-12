import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

/**
 * Barra de navegación superior. Se adapta a la estética global definida en
 * index.html usando clases en lugar de estilos inline. Muestra enlaces a las
 * distintas secciones del portafolio y al panel para usuarios autenticados.
 */
const NavBar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Clase dinámica para los enlaces activos
  const linkClass = ({ isActive }) =>
    "navbar-link" + (isActive ? " navbar-link-active" : "");

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-left">
          <div className="navbar-logo">Desarrollo Web · Portafolio</div>
          <div className="navbar-links">
            <NavLink to="/" end className={linkClass}>
              Portafolio
            </NavLink>
            <NavLink to="/clients" className={linkClass}>
              Clientes
            </NavLink>
            {user && (
              <NavLink to="/dashboard" className={linkClass}>
                Panel
              </NavLink>
            )}
          </div>
        </div>
        <div className="navbar-right">
          {user ? (
            <>
              <span style={{ opacity: 0.9, fontSize: "0.85rem" }}>{user.name}</span>
              <button className="btn-small" onClick={handleLogout}>
                Cerrar sesión
              </button>
            </>
          ) : (
            <>
              <button className="btn-small" onClick={() => navigate("/login")}>Iniciar sesión</button>
              <button className="btn-primary" onClick={() => navigate("/register")}>Registrarse</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;