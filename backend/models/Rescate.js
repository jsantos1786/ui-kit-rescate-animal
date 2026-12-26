// Modelo de datos: define cómo se guarda un rescate en MongoDB.
const mongoose = require('mongoose');

const rescateSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: [true, 'El título es obligatorio'], trim: true, maxlength: 100 },
    descripcion: { type: String, trim: true, maxlength: 500, default: '' },
    categoria: {
      type: String,
      required: [true, 'La categoría es obligatoria'],
      enum: { values: ['Perro', 'Gato', 'Silvestre'], message: 'Categoría no válida' },
    },
    urgencia: {
      type: String,
      required: [true, 'La urgencia es obligatoria'],
      enum: { values: ['Alta', 'Media', 'Baja'], message: 'Urgencia no válida' },
    },
    estado: {
      type: String,
      enum: { values: ['Rescatado', 'En Tratamiento', 'En Adopción', 'Adoptado'], message: 'Estado no válido' },
      default: 'Rescatado',
    },
  },
  { timestamps: true } // agrega createdAt y updatedAt automáticamente
);

// En las respuestas JSON se muestra "id" en lugar de "_id".
rescateSchema.set('toJSON', {
  versionKey: false,
  transform: (doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
  },
});

module.exports = mongoose.model('Rescate', rescateSchema);
