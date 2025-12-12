import mongoose from "mongoose";
import dotenv from "dotenv";
import PortfolioProject from "./models/PortfolioProject.js";
import Client from "./models/Client.js";

// Cargar variables de entorno desde .env si existe
dotenv.config();

/**
 * Script de inicialización de datos de ejemplo para el portafolio.
 * Ejecuta este archivo con `node src/seed.js` después de configurar la base de datos
 * en tu archivo .env para poblar la colección de clientes y proyectos con ejemplos
 * reales. Estos datos sirven para mostrar la aplicación con contenido sin tener
 * que crear manualmente cada entrada desde la interfaz.
 */
async function seed() {
  try {
    const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/AH2023";
    await mongoose.connect(uri);
    console.log("Conexión a la base de datos establecida");

    // Eliminar datos previos para evitar duplicados
    await PortfolioProject.deleteMany({});
    await Client.deleteMany({});

    // Crear clientes de ejemplo
    const clients = await Client.insertMany([
      {
        name: "Grand Market Open",
        photo: "https://via.placeholder.com/80x80?text=GMO",
        description:
          "Festival de emprendedores al aire libre en Pueblo Caamaño con stands, música y gastronomía.",
      },
      {
        name: "REMAX Bahía",
        photo: "https://via.placeholder.com/80x80?text=RB",
        description:
          "Equipo inmobiliario enfocado en captar y potenciar nuevos agentes a través de mentoring y marketing.",
      },
    ]);

    // Crear proyectos del portafolio de ejemplo. Se incluyen proyectos ficticios para las
    // categorías Frontend, Backend y UX/UI. Cada proyecto utiliza una imagen local
    // ubicada en la carpeta `frontend/public/assets` para que se muestre correctamente
    // en el front-end. El enlace del proyecto de backend apunta al repositorio
    // proporcionado por el usuario.
    const projectsData = [
      // Proyectos de Frontend (imágenes de "Proyrctos-frontend.zip")
      {
        name: "Landing BP",
        description: "Sitio web corporativo para la empresa BP con diseño responsivo y secciones informativas.",
        technologies: ["HTML", "CSS", "JavaScript"],
        link: null,
        image: "/assets/frontend/Bp.jpg",
        section: "Frontend",
      },
      {
        name: "Landing Café",
        description: "Página promocional para una cafetería de especialidad, con menú interactivo y formulario de contacto.",
        technologies: ["HTML", "CSS", "JavaScript"],
        link: null,
        image: "/assets/frontend/cafe.jpg",
        section: "Frontend",
      },
      {
        name: "Landing GMO",
        description: "Landing page para el evento Grand Market Open, diseñada para inscribir expositores y visitantes.",
        technologies: ["HTML", "CSS", "JavaScript"],
        link: null,
        image: "/assets/frontend/gmo.jpg",
        section: "Frontend",
      },
      {
        name: "Mockup Aplicación",
        description: "Vista previa de una aplicación con diseño minimalista y adaptable a dispositivos móviles.",
        technologies: ["HTML", "CSS", "JavaScript"],
        link: null,
        image: "/assets/frontend/mokup.jpg",
        section: "Frontend",
      },
      // Proyecto de Backend (repositorio de portafolio)
      {
        name: "Portafolio Backend",
        description: "Repositorio que agrupa los distintos proyectos de backend desarrollados para este portafolio académico.",
        technologies: ["Node.js", "Express", "MongoDB"],
        link: "https://github.com/SantinoRusso/Portfolio_Backend.git",
        image: "https://via.placeholder.com/640x360?text=Backend+Repo",
        section: "Backend",
      },
      // Proyectos de UX/UI (imágenes de "UX-UI.zip")
      {
        name: "Diseño UX/UI 1",
        description: "Prototipo de interfaz de usuario para aplicación móvil, centrado en la experiencia de usuario.",
        technologies: ["Figma", "UX Design"],
        link: null,
        image: "/assets/uxui/ux_ui_1.png",
        section: "UX/UI",
      },
      {
        name: "Diseño UX/UI 2",
        description: "Concepto de diseño de dashboard con componentes modulables y esquema cromático profesional.",
        technologies: ["Figma", "UI Design"],
        link: null,
        image: "/assets/uxui/ux_ui_2.png",
        section: "UX/UI",
      },
      {
        name: "Diseño UX/UI 3",
        description: "Maqueta de interfaz para tienda en línea con foco en usabilidad y procesos de compra sencillos.",
        technologies: ["Figma", "UI Design"],
        link: null,
        image: "/assets/uxui/ux_ui_3.png",
        section: "UX/UI",
      },
      {
        name: "Diseño UX/UI 4",
        description: "Sistema de diseño para plataforma SaaS con patrones reutilizables y guía de estilos.",
        technologies: ["Figma", "UX Design"],
        link: null,
        image: "/assets/uxui/ux_ui_4.png",
        section: "UX/UI",
      },
    ];

    const projects = await PortfolioProject.insertMany(projectsData);

    console.log(`Datos insertados: ${clients.length} clientes y ${projects.length} proyectos`);
  } catch (error) {
    console.error("Error durante la inserción de datos", error);
  } finally {
    await mongoose.disconnect();
    console.log("Desconectado de la base de datos");
    process.exit(0);
  }
}

seed();