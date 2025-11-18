const express = require('express');
const pagamentosController = require('../controllers/pagamentosController');

const router = express.Router();

router.get('/', pagamentosController.list);
router.get('/:id', pagamentosController.getById);
router.post('/', pagamentosController.create);
router.put('/:id', pagamentosController.update);
router.delete('/:id', pagamentosController.remove);

module.exports = router;
