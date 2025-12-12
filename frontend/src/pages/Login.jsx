import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

/**
 * Página de inicio de sesión. Utiliza las clases de estilos globales para
 * presentar un formulario consistente con el resto de la aplicación.
 */
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { login, token } = useAuth();

  if (token) {
    navigate("/");
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!email || !password) {
      setError("El email y la contraseña son obligatorios");
      return;
    }
    const result = await login(email, password);
    if (result.ok) {
      navigate("/");
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="app-main">
      <div className="auth-wrapper">
        <h2 className="auth-title">Ingresar al panel</h2>
        <p className="auth-subtitle">
          Gestioná tus proyectos, tareas y clientes desde un solo lugar.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="email" className="auth-label">
              Email
            </label>
            <input
              id="email"
              className="auth-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
            />
          </div>
          <div className="auth-field">
            <label htmlFor="password" className="auth-label">
              Contraseña
            </label>
            <input
              id="password"
              className="auth-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
            />
          </div>
          {error && <p className="auth-error">{error}</p>}
          <button type="submit" className="btn-primary" style={{ width: "100%", marginTop: "0.5rem" }}>
            Entrar
          </button>
        </form>
        <p className="auth-footer-text">
          ¿No tenés cuenta? <Link to="/register">Crear cuenta</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;