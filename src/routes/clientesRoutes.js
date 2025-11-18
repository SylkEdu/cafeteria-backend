const express = require('express');
const clientesController = require('../controllers/clientesController');

const router = express.Router();

router.get('/', clientesController.list);
router.get('/:id', clientesController.getById);
router.post('/', clientesController.create);
router.put('/:id', clientesController.update);
router.delete('/:id', clientesController.remove);

module.exports = router;
