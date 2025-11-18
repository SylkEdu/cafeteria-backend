const express = require('express');
const categoriasController = require('../controllers/categoriasController');

const router = express.Router();

router.get('/', categoriasController.list);
router.get('/:id', categoriasController.getById);
router.post('/', categoriasController.create);
router.put('/:id', categoriasController.update);
router.delete('/:id', categoriasController.remove);

module.exports = router;
