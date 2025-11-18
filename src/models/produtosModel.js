const { query } = require('../config/database');

async function listProdutos() {
  const result = await query(
    `SELECT p.*, c.nome AS categoria_nome
     FROM produtos p
     LEFT JOIN categorias c ON c.id_categoria = p.id_categoria
     ORDER BY p.id_produto`
  );
  return result.rows;
}

async function getProdutoById(id) {
  const result = await query(
    `SELECT p.*, c.nome AS categoria_nome
     FROM produtos p
     LEFT JOIN categorias c ON c.id_categoria = p.id_categoria
     WHERE p.id_produto = $1`,
    [id]
  );
  return result.rows[0] || null;
}

async function createProduto(data) {
  const { id_categoria, nome, descricao, preco, estoque, ativo = true } = data;
  const result = await query(
    `INSERT INTO produtos
     (id_categoria, nome, descricao, preco, estoque, ativo)
     VALUES ($1,$2,$3,$4,$5,$6)
     RETURNING *`,
    [id_categoria, nome, descricao, preco, estoque, ativo]
  );
  return result.rows[0];
}

async function updateProduto(id, data) {
  const { id_categoria, nome, descricao, preco, estoque, ativo } = data;
  const result = await query(
    `UPDATE produtos
     SET id_categoria = $1,
         nome = $2,
         descricao = $3,
         preco = $4,
         estoque = $5,
         ativo = $6
     WHERE id_produto = $7
     RETURNING *`,
    [id_categoria, nome, descricao, preco, estoque, ativo, id]
  );
  return result.rows[0] || null;
}

async function deleteProduto(id) {
  const result = await query(
    'DELETE FROM produtos WHERE id_produto = $1 RETURNING *',
    [id]
  );
  return result.rows[0] || null;
}

module.exports = {
  listProdutos,
  getProdutoById,
  createProduto,
  updateProduto,
  deleteProduto,
};
