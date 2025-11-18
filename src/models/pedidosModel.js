const { query } = require('../config/database');

async function listPedidos() {
  const result = await query(
    `SELECT p.*, c.nome_completo AS cliente_nome
     FROM pedidos p
     LEFT JOIN clientes c ON c.id_cliente = p.id_cliente
     ORDER BY p.id_pedido`
  );
  return result.rows;
}

async function getPedidoById(id) {
  const result = await query(
    `SELECT p.*, c.nome_completo AS cliente_nome
     FROM pedidos p
     LEFT JOIN clientes c ON c.id_cliente = p.id_cliente
     WHERE p.id_pedido = $1`,
    [id]
  );
  return result.rows[0] || null;
}

async function createPedido({ id_cliente, id_endereco, status = 'ABERTO', valor_total = 0 }) {
  const result = await query(
    `INSERT INTO pedidos
     (id_cliente, id_endereco, status, valor_total)
     VALUES ($1,$2,$3,$4)
     RETURNING *`,
    [id_cliente, id_endereco, status, valor_total]
  );
  return result.rows[0];
}

async function updatePedido(id, { id_cliente, id_endereco, status, valor_total }) {
  const result = await query(
    `UPDATE pedidos
     SET id_cliente = $1,
         id_endereco = $2,
         status = $3,
         valor_total = $4
     WHERE id_pedido = $5
     RETURNING *`,
    [id_cliente, id_endereco, status, valor_total, id]
  );
  return result.rows[0] || null;
}

async function deletePedido(id) {
  const result = await query(
    'DELETE FROM pedidos WHERE id_pedido = $1 RETURNING *',
    [id]
  );
  return result.rows[0] || null;
}

module.exports = {
  listPedidos,
  getPedidoById,
  createPedido,
  updatePedido,
  deletePedido,
};
