import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import NavBar from "./components/NavBar.jsx";
import Portfolio from "./pages/Portfolio.jsx";
import PortfolioDetail from "./pages/PortfolioDetail.jsx";
import PortfolioEdit from "./pages/PortfolioEdit.jsx";
import Clients from "./pages/Clients.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";

// Componente de ruta protegida. Redirige a /login si no existe token
const PrivateRoute = ({ children }) => {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" replace />;
};

/**
 * Componente principal de la aplicación. Define todas las rutas y
 * renderiza la barra de navegación en todas las páginas.
 */
const App = () => {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/portfolio/new" element={<PrivateRoute><PortfolioEdit /></PrivateRoute>} />
        <Route path="/portfolio/:id" element={<PortfolioDetail />} />
        <Route path="/portfolio/:id/edit" element={<PrivateRoute><PortfolioEdit /></PrivateRoute>} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/projects/:id" element={<PrivateRoute><ProjectDetail /></PrivateRoute>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};

export default App;