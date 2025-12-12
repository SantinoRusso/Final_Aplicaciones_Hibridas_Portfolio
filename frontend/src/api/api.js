import axios from "axios";

/**
 * Instancia de Axios configurada con la URL base de la API. Este módulo
 * intercepta cada petición para agregar el token de autenticación si
 * existe en localStorage. De esta manera nos aseguramos de que todas
 * las peticiones a endpoints protegidos incluyan el header Authorization.
 */
const api = axios.create({
  baseURL: "http://localhost:4000/api",
});

// Interceptor para añadir el token al header Authorization
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;