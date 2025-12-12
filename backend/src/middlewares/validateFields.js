// src/middlewares/validateFields.js
// Middleware para extraer los errores de express-validator y devolverlos
// en un formato legible. Si no hay errores, pasa al siguiente middleware.

import { validationResult } from "express-validator";

export const validateFields = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      ok: false,
      errors: errors.array().map((e) => ({ field: e.param, msg: e.msg })),
    });
  }
  return next();
};