const express = require('express');
const itensPedidoController = require('../controllers/itensPedidoController');

const router = express.Router();

router.get('/', itensPedidoController.list);
router.get('/:id', itensPedidoController.getById);
router.post('/', itensPedidoController.create);
router.put('/:id', itensPedidoController.update);
router.delete('/:id', itensPedidoController.remove);

module.exports = router;
