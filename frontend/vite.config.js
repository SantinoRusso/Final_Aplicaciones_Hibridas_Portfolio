import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Configuración de Vite para la aplicación React. La propiedad server.port
// se configura en 3333 para cumplir con el enunciado del examen.

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3333,
  },
  build: {
    outDir: "dist",
  },
});