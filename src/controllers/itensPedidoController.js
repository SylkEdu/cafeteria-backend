const itensPedidoModel = require('../models/itensPedidoModel');

async function list(req, res) {
  try {
    const itens = await itensPedidoModel.listItensPedido();
    res.json(itens);
  } catch (error) {
    console.error('Erro GET /itens-pedido:', error);
    res.status(500).json({ error: 'Erro ao listar itens de pedido' });
  }
}

async function getById(req, res) {
  const { id } = req.params;
  try {
    const item = await itensPedidoModel.getItemPedidoById(id);
    if (!item) {
      return res.status(404).json({ error: 'Item de pedido não encontrado' });
    }
    res.json(item);
  } catch (error) {
    console.error('Erro GET /itens-pedido/:id:', error);
    res.status(500).json({ error: 'Erro ao buscar item de pedido' });
  }
}

async function create(req, res) {
  try {
    const item = await itensPedidoModel.createItemPedido(req.body);
    res.status(201).json(item);
  } catch (error) {
    console.error('Erro POST /itens-pedido:', error);
    res.status(500).json({ error: 'Erro ao criar item de pedido' });
  }
}

async function update(req, res) {
  const { id } = req.params;
  try {
    const item = await itensPedidoModel.updateItemPedido(id, req.body);
    if (!item) {
      return res.status(404).json({ error: 'Item de pedido não encontrado' });
    }
    res.json(item);
  } catch (error) {
    console.error('Erro PUT /itens-pedido/:id:', error);
    res.status(500).json({ error: 'Erro ao atualizar item de pedido' });
  }
}

async function remove(req, res) {
  const { id } = req.params;
  try {
    const item = await itensPedidoModel.deleteItemPedido(id);
    if (!item) {
      return res.status(404).json({ error: 'Item de pedido não encontrado' });
    }
    res.json({ message: 'Item de pedido excluído com sucesso' });
  } catch (error) {
    console.error('Erro DELETE /itens-pedido/:id:', error);
    res.status(500).json({ error: 'Erro ao excluir item de pedido' });
  }
}

module.exports = { list, getById, create, update, remove };
