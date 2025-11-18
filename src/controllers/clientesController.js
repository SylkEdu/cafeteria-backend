const clientesModel = require('../models/clientesModel');

async function list(req, res) {
  try {
    const clientes = await clientesModel.listClientes();
    res.json(clientes);
  } catch (error) {
    console.error('Erro GET /clientes:', error);
    res.status(500).json({ error: 'Erro ao listar clientes' });
  }
}

async function getById(req, res) {
  const { id } = req.params;
  try {
    const cliente = await clientesModel.getClienteById(id);
    if (!cliente) {
      return res.status(404).json({ error: 'Cliente não encontrado' });
    }
    res.json(cliente);
  } catch (error) {
    console.error('Erro GET /clientes/:id:', error);
    res.status(500).json({ error: 'Erro ao buscar cliente' });
  }
}

async function create(req, res) {
  try {
    const cliente = await clientesModel.createCliente(req.body);
    res.status(201).json(cliente);
  } catch (error) {
    console.error('Erro POST /clientes:', error);
    res.status(500).json({ error: 'Erro ao criar cliente' });
  }
}

async function update(req, res) {
  const { id } = req.params;
  try {
    const cliente = await clientesModel.updateCliente(id, req.body);
    if (!cliente) {
      return res.status(404).json({ error: 'Cliente não encontrado' });
    }
    res.json(cliente);
  } catch (error) {
    console.error('Erro PUT /clientes/:id:', error);
    res.status(500).json({ error: 'Erro ao atualizar cliente' });
  }
}

async function remove(req, res) {
  const { id } = req.params;
  try {
    const cliente = await clientesModel.deleteCliente(id);
    if (!cliente) {
      return res.status(404).json({ error: 'Cliente não encontrado' });
    }
    res.json({ message: 'Cliente excluído com sucesso' });
  } catch (error) {
    console.error('Erro DELETE /clientes/:id:', error);
    res.status(500).json({ error: 'Erro ao excluir cliente (verifique relacionamentos)' });
  }
}

module.exports = { list, getById, create, update, remove };
