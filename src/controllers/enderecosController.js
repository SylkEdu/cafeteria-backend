const enderecosModel = require('../models/enderecosModel');

async function list(req, res) {
  try {
    const enderecos = await enderecosModel.listEnderecos();
    res.json(enderecos);
  } catch (error) {
    console.error('Erro GET /enderecos:', error);
    res.status(500).json({ error: 'Erro ao listar endereços' });
  }
}

async function getById(req, res) {
  const { id } = req.params;
  try {
    const endereco = await enderecosModel.getEnderecoById(id);
    if (!endereco) {
      return res.status(404).json({ error: 'Endereço não encontrado' });
    }
    res.json(endereco);
  } catch (error) {
    console.error('Erro GET /enderecos/:id:', error);
    res.status(500).json({ error: 'Erro ao buscar endereço' });
  }
}

async function create(req, res) {
  try {
    const endereco = await enderecosModel.createEndereco(req.body);
    res.status(201).json(endereco);
  } catch (error) {
    console.error('Erro POST /enderecos:', error);
    res.status(500).json({ error: 'Erro ao criar endereço' });
  }
}

async function update(req, res) {
  const { id } = req.params;
  try {
    const endereco = await enderecosModel.updateEndereco(id, req.body);
    if (!endereco) {
      return res.status(404).json({ error: 'Endereço não encontrado' });
    }
    res.json(endereco);
  } catch (error) {
    console.error('Erro PUT /enderecos/:id:', error);
    res.status(500).json({ error: 'Erro ao atualizar endereço' });
  }
}

async function remove(req, res) {
  const { id } = req.params;
  try {
    const endereco = await enderecosModel.deleteEndereco(id);
    if (!endereco) {
      return res.status(404).json({ error: 'Endereço não encontrado' });
    }
    res.json({ message: 'Endereço excluído com sucesso' });
  } catch (error) {
    console.error('Erro DELETE /enderecos/:id:', error);
    res.status(500).json({ error: 'Erro ao excluir endereço (verifique relacionamentos)' });
  }
}

module.exports = { list, getById, create, update, remove };
