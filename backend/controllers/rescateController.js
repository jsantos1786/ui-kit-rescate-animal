// Controlador: contiene la lógica de cada operación CRUD.
const mongoose = require('mongoose');
const Rescate = require('../models/Rescate');

// Campos que el cliente puede enviar. Cualquier otro campo se ignora.
const CAMPOS = ['titulo', 'descripcion', 'categoria', 'urgencia', 'estado'];

// Toma solo los campos permitidos y exige que sean texto (evita inyección de operadores).
function limpiarDatos(body) {
  const datos = {};
  for (const campo of CAMPOS) {
    if (body[campo] !== undefined && typeof body[campo] === 'string') {
      datos[campo] = body[campo];
    }
  }
  return datos;
}

// Convierte los errores de validación de Mongoose en una respuesta 400.
function responderError(res, error) {
  if (error.name === 'ValidationError') {
    const mensajes = Object.values(error.errors).map((e) => e.message);
    return res.status(400).json({ error: 'Datos no válidos', detalles: mensajes });
  }
  console.error(error);
  return res.status(500).json({ error: 'Error interno del servidor' });
}

// GET /rescates: lista todos los casos.
exports.listar = async (req, res) => {
  try {
    const rescates = await Rescate.find().sort({ createdAt: -1 });
    res.status(200).json(rescates);
  } catch (error) {
    responderError(res, error);
  }
};

// GET /rescates/:id: busca un caso específico.
exports.obtener = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'El id no es válido' });
    }
    const rescate = await Rescate.findById(req.params.id);
    if (!rescate) return res.status(404).json({ error: 'Rescate no encontrado' });
    res.status(200).json(rescate);
  } catch (error) {
    responderError(res, error);
  }
};

// POST /rescates: registra un nuevo animal rescatado.
exports.crear = async (req, res) => {
  try {
    const rescate = await Rescate.create(limpiarDatos(req.body));
    res.status(201).json(rescate);
  } catch (error) {
    responderError(res, error);
  }
};

// PUT /rescates/:id: actualiza el estado o los detalles de un expediente.
exports.actualizar = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'El id no es válido' });
    }
    const rescate = await Rescate.findByIdAndUpdate(req.params.id, limpiarDatos(req.body), {
     returnDocument: 'after',// devuelve el documento ya actualizado
      runValidators: true, // aplica las reglas del modelo
    });
    if (!rescate) return res.status(404).json({ error: 'Rescate no encontrado' });
    res.status(200).json(rescate);
  } catch (error) {
    responderError(res, error);
  }
};

// DELETE /rescates/:id: elimina un registro.
exports.eliminar = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'El id no es válido' });
    }
    const rescate = await Rescate.findByIdAndDelete(req.params.id);
    if (!rescate) return res.status(404).json({ error: 'Rescate no encontrado' });
    res.status(200).json({ mensaje: 'Rescate eliminado correctamente' });
  } catch (error) {
    responderError(res, error);
  }
};
