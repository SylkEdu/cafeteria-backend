const produtosModel = require('../models/produtosModel');

async function list(req, res) {
  try {
    const produtos = await produtosModel.listProdutos();
    res.json(produtos);
  } catch (error) {
    console.error('Erro GET /produtos:', error);
    res.status(500).json({ error: 'Erro ao listar produtos' });
  }
}

async function getById(req, res) {
  const { id } = req.params;
  try {
    const produto = await produtosModel.getProdutoById(id);
    if (!produto) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }
    res.json(produto);
  } catch (error) {
    console.error('Erro GET /produtos/:id:', error);
    res.status(500).json({ error: 'Erro ao buscar produto' });
  }
}

async function create(req, res) {
  try {
    const produto = await produtosModel.createProduto(req.body);
    res.status(201).json(produto);
  } catch (error) {
    console.error('Erro POST /produtos:', error);
    res.status(500).json({ error: 'Erro ao criar produto' });
  }
}

async function update(req, res) {
  const { id } = req.params;
  try {
    const produto = await produtosModel.updateProduto(id, req.body);
    if (!produto) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }
    res.json(produto);
  } catch (error) {
    console.error('Erro PUT /produtos/:id:', error);
    res.status(500).json({ error: 'Erro ao atualizar produto' });
  }
}

async function remove(req, res) {
  const { id } = req.params;
  try {
    const produto = await produtosModel.deleteProduto(id);
    if (!produto) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }
    res.json({ message: 'Produto excluído com sucesso' });
  } catch (error) {
    console.error('Erro DELETE /produtos/:id:', error);
    res.status(500).json({ error: 'Erro ao excluir produto (verifique relacionamentos)' });
  }
}

module.exports = { list, getById, create, update, remove };
