const categoriasModel = require('../models/categoriasModel');

async function list(req, res) {
  try {
    const categorias = await categoriasModel.listCategorias();
    res.json(categorias);
  } catch (error) {
    console.error('Erro GET /categorias:', error);
    res.status(500).json({ error: 'Erro ao listar categorias' });
  }
}

async function getById(req, res) {
  const { id } = req.params;
  try {
    const categoria = await categoriasModel.getCategoriaById(id);
    if (!categoria) {
      return res.status(404).json({ error: 'Categoria não encontrada' });
    }
    res.json(categoria);
  } catch (error) {
    console.error('Erro GET /categorias/:id:', error);
    res.status(500).json({ error: 'Erro ao buscar categoria' });
  }
}

async function create(req, res) {
  try {
    const categoria = await categoriasModel.createCategoria(req.body);
    res.status(201).json(categoria);
  } catch (error) {
    console.error('Erro POST /categorias:', error);
    res.status(500).json({ error: 'Erro ao criar categoria' });
  }
}

async function update(req, res) {
  const { id } = req.params;
  try {
    const categoria = await categoriasModel.updateCategoria(id, req.body);
    if (!categoria) {
      return res.status(404).json({ error: 'Categoria não encontrada' });
    }
    res.json(categoria);
  } catch (error) {
    console.error('Erro PUT /categorias/:id:', error);
    res.status(500).json({ error: 'Erro ao atualizar categoria' });
  }
}

async function remove(req, res) {
  const { id } = req.params;
  try {
    const categoria = await categoriasModel.deleteCategoria(id);
    if (!categoria) {
      return res.status(404).json({ error: 'Categoria não encontrada' });
    }
    res.json({ message: 'Categoria excluída com sucesso' });
  } catch (error) {
    console.error('Erro DELETE /categorias/:id:', error);
    res.status(500).json({ error: 'Erro ao excluir categoria (verifique relacionamentos)' });
  }
}

module.exports = { list, getById, create, update, remove };
