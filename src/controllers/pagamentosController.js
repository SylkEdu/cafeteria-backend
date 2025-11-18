const pagamentosModel = require('../models/pagamentosModel');

async function list(req, res) {
  try {
    const pagamentos = await pagamentosModel.listPagamentos();
    res.json(pagamentos);
  } catch (error) {
    console.error('Erro GET /pagamentos:', error);
    res.status(500).json({ error: 'Erro ao listar pagamentos' });
  }
}

async function getById(req, res) {
  const { id } = req.params;
  try {
    const pagamento = await pagamentosModel.getPagamentoById(id);
    if (!pagamento) {
      return res.status(404).json({ error: 'Pagamento não encontrado' });
    }
    res.json(pagamento);
  } catch (error) {
    console.error('Erro GET /pagamentos/:id:', error);
    res.status(500).json({ error: 'Erro ao buscar pagamento' });
  }
}

async function create(req, res) {
  try {
    const pagamento = await pagamentosModel.createPagamento(req.body);
    res.status(201).json(pagamento);
  } catch (error) {
    console.error('Erro POST /pagamentos:', error);
    res.status(500).json({ error: 'Erro ao criar pagamento' });
  }
}

async function update(req, res) {
  const { id } = req.params;
  try {
    const pagamento = await pagamentosModel.updatePagamento(id, req.body);
    if (!pagamento) {
      return res.status(404).json({ error: 'Pagamento não encontrado' });
    }
    res.json(pagamento);
  } catch (error) {
    console.error('Erro PUT /pagamentos/:id:', error);
    res.status(500).json({ error: 'Erro ao atualizar pagamento' });
  }
}

async function remove(req, res) {
  const { id } = req.params;
  try {
    const pagamento = await pagamentosModel.deletePagamento(id);
    if (!pagamento) {
      return res.status(404).json({ error: 'Pagamento não encontrado' });
    }
    res.json({ message: 'Pagamento excluído com sucesso' });
  } catch (error) {
    console.error('Erro DELETE /pagamentos/:id:', error);
    res.status(500).json({ error: 'Erro ao excluir pagamento' });
  }
}

module.exports = { list, getById, create, update, remove };
