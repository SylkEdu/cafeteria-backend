const express = require('express');
const healthRoutes = require('./healthRoutes');
const clientesRoutes = require('./clientesRoutes');
const enderecosRoutes = require('./enderecosRoutes');
const categoriasRoutes = require('./categoriasRoutes');
const produtosRoutes = require('./produtosRoutes');
const pedidosRoutes = require('./pedidosRoutes');
const itensPedidoRoutes = require('./itensPedidoRoutes');
const pagamentosRoutes = require('./pagamentosRoutes');

const router = express.Router();

router.use(healthRoutes);
router.use('/clientes', clientesRoutes);
router.use('/enderecos', enderecosRoutes);
router.use('/categorias', categoriasRoutes);
router.use('/produtos', produtosRoutes);
router.use('/pedidos', pedidosRoutes);
router.use('/itens-pedido', itensPedidoRoutes);
router.use('/pagamentos', pagamentosRoutes);

module.exports = router;
