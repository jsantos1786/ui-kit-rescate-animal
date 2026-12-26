// Punto de entrada del servidor: conecta con MongoDB y publica la API.
require('dotenv').config(); // carga las variables del archivo .env
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const rescateRoutes = require('./routes/rescateRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());          // permite peticiones desde otro dominio (el frontend)
app.use(express.json());  // permite recibir JSON en el cuerpo de las peticiones

// Ruta de prueba para comprobar que el servidor está activo.
app.get('/', (req, res) => {
  res.json({ mensaje: 'API del Sistema de Control de Rescates (Huellitas)' });
});

app.use('/rescates', rescateRoutes);

// Respuesta para rutas que no existen.
app.use((req, res) => res.status(404).json({ error: 'Ruta no encontrada' }));

// Conexión a la base de datos y arranque del servidor.
if (!process.env.MONGODB_URI) {
  console.error('Falta la variable MONGODB_URI en el archivo .env');
  process.exit(1);
}

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Conectado a MongoDB Atlas');
    app.listen(PORT, () => console.log(`Servidor escuchando en http://localhost:${PORT}`));
  })
  .catch((error) => {
    console.error('No se pudo conectar a MongoDB:', error.message);
    process.exit(1);
  });
