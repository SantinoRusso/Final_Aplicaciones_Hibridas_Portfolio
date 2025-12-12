// src/config/db.js
// Configura la conexión a MongoDB usando Mongoose. Por defecto se conecta
// a la base de datos "AH2023" en localhost. Se recomienda definir la
// variable MONGO_URI en un archivo .env para conexiones remotas.

import mongoose from "mongoose";

const connectDB = async () => {
  const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/AH2023";
  try {
    const conn = await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`🗄️  MongoDB conectado: ${conn.connection.host}/${conn.connection.name}`);
  } catch (error) {
    console.error("❌ Error al conectar a MongoDB:", error.message);
    process.exit(1);
  }
};

export default connectDB;