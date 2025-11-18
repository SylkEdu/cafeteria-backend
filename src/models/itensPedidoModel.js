const { query } = require('../config/database');

async function listItensPedido() {
  const result = await query(
    `SELECT i.*, p.nome AS produto_nome
     FROM itens_pedido i
     LEFT JOIN produtos p ON p.id_produto = i.id_produto
     ORDER BY i.id_item_pedido`
  );
  return result.rows;
}

async function getItemPedidoById(id) {
  const result = await query(
    `SELECT i.*, p.nome AS produto_nome
     FROM itens_pedido i
     LEFT JOIN produtos p ON p.id_produto = i.id_produto
     WHERE i.id_item_pedido = $1`,
    [id]
  );
  return result.rows[0] || null;
}

async function listItensByPedido(pedidoId) {
  const result = await query(
    `SELECT i.*, pr.nome AS produto_nome
     FROM itens_pedido i
     LEFT JOIN produtos pr ON pr.id_produto = i.id_produto
     WHERE i.id_pedido = $1`,
    [pedidoId]
  );
  return result.rows;
}

async function createItemPedido({ id_pedido, id_produto, quantidade, preco_unitario }) {
  const result = await query(
    `INSERT INTO itens_pedido (id_pedido, id_produto, quantidade, preco_unitario)
     VALUES ($1,$2,$3,$4)
     RETURNING *`,
    [id_pedido, id_produto, quantidade, preco_unitario]
  );
  return result.rows[0];
}

async function updateItemPedido(id, { id_pedido, id_produto, quantidade, preco_unitario }) {
  const result = await query(
    `UPDATE itens_pedido
     SET id_pedido = $1,
         id_produto = $2,
         quantidade = $3,
         preco_unitario = $4
     WHERE id_item_pedido = $5
     RETURNING *`,
    [id_pedido, id_produto, quantidade, preco_unitario, id]
  );
  return result.rows[0] || null;
}

async function deleteItemPedido(id) {
  const result = await query(
    'DELETE FROM itens_pedido WHERE id_item_pedido = $1 RETURNING *',
    [id]
  );
  return result.rows[0] || null;
}

module.exports = {
  listItensPedido,
  getItemPedidoById,
  listItensByPedido,
  createItemPedido,
  updateItemPedido,
  deleteItemPedido,
};
