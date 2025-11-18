const express = require('express');
const enderecosController = require('../controllers/enderecosController');

const router = express.Router();

router.get('/', enderecosController.list);
router.get('/:id', enderecosController.getById);
router.post('/', enderecosController.create);
router.put('/:id', enderecosController.update);
router.delete('/:id', enderecosController.remove);

module.exports = router;
