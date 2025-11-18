const express = require('express');
const pedidosController = require('../controllers/pedidosController');

const router = express.Router();

router.get('/', pedidosController.list);
router.get('/:id', pedidosController.getById);
router.post('/', pedidosController.create);
router.put('/:id', pedidosController.update);
router.delete('/:id', pedidosController.remove);

module.exports = router;
