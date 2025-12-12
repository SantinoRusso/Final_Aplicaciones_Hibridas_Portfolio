// src/controllers/clientController.js
// Controladores para clientes en el portafolio. Permiten
// administrar clientes con CRUD básico.

import Client from "../models/Client.js";

// Obtener todos los clientes
export const getClients = async (req, res) => {
  try {
    const clients = await Client.find().sort({ name: 1 });
    return res.status(200).json({ ok: true, clients });
  } catch (error) {
    console.error("Error en getClients:", error);
    return res.status(500).json({ ok: false, message: "Error al obtener clientes" });
  }
};

// Obtener un cliente
export const getClient = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({ ok: false, message: "Cliente no encontrado" });
    }
    return res.status(200).json({ ok: true, client });
  } catch (error) {
    console.error("Error en getClient:", error);
    return res.status(500).json({ ok: false, message: "Error al obtener cliente" });
  }
};

// Crear cliente
export const createClient = async (req, res) => {
  try {
    const { name, photo, description } = req.body;
    if (!name) {
      return res.status(400).json({ ok: false, message: "El nombre del cliente es obligatorio" });
    }
    const client = await Client.create({ name, photo, description });
    return res.status(201).json({ ok: true, client });
  } catch (error) {
    console.error("Error en createClient:", error);
    return res.status(500).json({ ok: false, message: "Error al crear cliente" });
  }
};

// Actualizar cliente
export const updateClient = async (req, res) => {
  try {
    const { id } = req.params;
    const client = await Client.findById(id);
    if (!client) {
      return res.status(404).json({ ok: false, message: "Cliente no encontrado" });
    }
    const { name, photo, description } = req.body;
    if (name !== undefined) client.name = name;
    if (photo !== undefined) client.photo = photo;
    if (description !== undefined) client.description = description;
    await client.save();
    return res.status(200).json({ ok: true, client });
  } catch (error) {
    console.error("Error en updateClient:", error);
    return res.status(500).json({ ok: false, message: "Error al actualizar cliente" });
  }
};

// Eliminar cliente
export const deleteClient = async (req, res) => {
  try {
    const { id } = req.params;
    const client = await Client.findById(id);
    if (!client) {
      return res.status(404).json({ ok: false, message: "Cliente no encontrado" });
    }
    await client.deleteOne();
    return res.status(200).json({ ok: true, message: "Cliente eliminado" });
  } catch (error) {
    console.error("Error en deleteClient:", error);
    return res.status(500).json({ ok: false, message: "Error al eliminar cliente" });
  }
};