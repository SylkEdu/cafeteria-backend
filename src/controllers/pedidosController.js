const pedidosModel = require('../models/pedidosModel');
const itensPedidoModel = require('../models/itensPedidoModel');

async function list(req, res) {
  try {
    const pedidos = await pedidosModel.listPedidos();
    res.json(pedidos);
  } catch (error) {
    console.error('Erro GET /pedidos:', error);
    res.status(500).json({ error: 'Erro ao listar pedidos' });
  }
}

async function getById(req, res) {
  const { id } = req.params;
  try {
    const pedido = await pedidosModel.getPedidoById(id);
    if (!pedido) {
      return res.status(404).json({ error: 'Pedido não encontrado' });
    }

    const itens = await itensPedidoModel.listItensByPedido(id);
    pedido.itens = itens;

    res.json(pedido);
  } catch (error) {
    console.error('Erro GET /pedidos/:id:', error);
    res.status(500).json({ error: 'Erro ao buscar pedido' });
  }
}

async function create(req, res) {
  try {
    const pedido = await pedidosModel.createPedido(req.body);
    res.status(201).json(pedido);
  } catch (error) {
    console.error('Erro POST /pedidos:', error);
    res.status(500).json({ error: 'Erro ao criar pedido' });
  }
}

async function update(req, res) {
  const { id } = req.params;
  try {
    const pedido = await pedidosModel.updatePedido(id, req.body);
    if (!pedido) {
      return res.status(404).json({ error: 'Pedido não encontrado' });
    }
    res.json(pedido);
  } catch (error) {
    console.error('Erro PUT /pedidos/:id:', error);
    res.status(500).json({ error: 'Erro ao atualizar pedido' });
  }
}

async function remove(req, res) {
  const { id } = req.params;
  try {
    const pedido = await pedidosModel.deletePedido(id);
    if (!pedido) {
      return res.status(404).json({ error: 'Pedido não encontrado' });
    }
    res.json({ message: 'Pedido excluído com sucesso' });
  } catch (error) {
    console.error('Erro DELETE /pedidos/:id:', error);
    res.status(500).json({ error: 'Erro ao excluir pedido' });
  }
}

module.exports = { list, getById, create, update, remove };
