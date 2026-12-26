// Rutas: relacionan cada método HTTP y URL con una función del controlador.
const express = require('express');
const controlador = require('../controllers/rescateController');

const router = express.Router();

router.get('/', controlador.listar);          // GET    /rescates
router.get('/:id', controlador.obtener);      // GET    /rescates/:id
router.post('/', controlador.crear);          // POST   /rescates
router.put('/:id', controlador.actualizar);   // PUT    /rescates/:id
router.delete('/:id', controlador.eliminar);  // DELETE /rescates/:id

module.exports = router;
