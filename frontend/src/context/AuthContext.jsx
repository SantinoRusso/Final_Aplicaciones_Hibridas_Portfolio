import React, { createContext, useContext, useState } from "react";
import axios from "axios";

// Contexto de autenticación para compartir el estado de usuario y
// las funciones de login, registro y logout en toda la aplicación.
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Estado de usuario y token almacenado en localStorage para persistencia
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("token") || null);

  // Función de inicio de sesión
  const login = async (email, password) => {
    try {
      const res = await axios.post("http://localhost:4000/api/auth/login", {
        email,
        password,
      });
      const { user, token } = res.data;
      setUser(user);
      setToken(token);
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", token);
      return { ok: true };
    } catch (error) {
      console.error("Error en login:", error.response?.data);
      const message = error.response?.data?.message || "Error al iniciar sesión";
      return { ok: false, message };
    }
  };

  // Función de registro
  const register = async (name, email, password) => {
    try {
      const res = await axios.post("http://localhost:4000/api/auth/register", {
        name,
        email,
        password,
      });
      const { user, token } = res.data;
      setUser(user);
      setToken(token);
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", token);
      return { ok: true };
    } catch (error) {
      console.error("Error en register:", error.response?.data);
      const message = error.response?.data?.message || "Error al registrarse";
      return { ok: false, message };
    }
  };

  // Cerrar sesión
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook personalizado para acceder al contexto
export const useAuth = () => {
  return useContext(AuthContext);
};