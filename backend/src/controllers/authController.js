// src/controllers/authController.js
// Controladores para el registro y login de usuarios y protección de rutas.

import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

// Generar un token JWT con el id del usuario
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || "secretKey", {
    expiresIn: "7d",
  });
};

// Registrar un usuario
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ ok: false, message: "Todos los campos son obligatorios" });
    }
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ ok: false, message: "Ya existe un usuario con ese email" });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const user = await User.create({ name, email, password: hashedPassword });
    return res.status(201).json({
      ok: true,
      message: "Usuario registrado correctamente",
      user: { id: user._id, name: user.name, email: user.email },
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error("Error en register:", error);
    return res.status(500).json({ ok: false, message: "Error en el servidor al registrar" });
  }
};

// Iniciar sesión
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ ok: false, message: "Email y contraseña son obligatorios" });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ ok: false, message: "Credenciales inválidas" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ ok: false, message: "Credenciales inválidas" });
    }
    return res.status(200).json({
      ok: true,
      message: "Login correcto",
      user: { id: user._id, name: user.name, email: user.email },
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error("Error en login:", error);
    return res.status(500).json({ ok: false, message: "Error en el servidor al iniciar sesión" });
  }
};

// Middleware para proteger rutas (requiere token JWT)
export const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "secretKey");
      req.user = await User.findById(decoded.id).select("-password");
      if (!req.user) {
        return res.status(401).json({ ok: false, message: "Usuario no encontrado" });
      }
      return next();
    } catch (error) {
      console.error("Error en protect:", error);
      return res.status(401).json({ ok: false, message: "Token inválido o expirado" });
    }
  }
  return res.status(401).json({ ok: false, message: "No se proporcionó token de autenticación" });
};