const { query } = require('../config/database');

async function listPagamentos() {
  const result = await query(
    `SELECT pg.*, p.status AS status_pedido
     FROM pagamentos pg
     LEFT JOIN pedidos p ON p.id_pedido = pg.id_pedido
     ORDER BY pg.id_pagamento`
  );
  return result.rows;
}

async function getPagamentoById(id) {
  const result = await query(
    `SELECT pg.*, p.status AS status_pedido
     FROM pagamentos pg
     LEFT JOIN pedidos p ON p.id_pedido = pg.id_pedido
     WHERE pg.id_pagamento = $1`,
    [id]
  );
  return result.rows[0] || null;
}

async function createPagamento(data) {
  const { id_pedido, forma_pagamento, status_pagamento = 'PENDENTE', data_pagamento, valor_pago } = data;
  const result = await query(
    `INSERT INTO pagamentos
     (id_pedido, forma_pagamento, status_pagamento, data_pagamento, valor_pago)
     VALUES ($1,$2,$3,$4,$5)
     RETURNING *`,
    [id_pedido, forma_pagamento, status_pagamento, data_pagamento, valor_pago]
  );
  return result.rows[0];
}

async function updatePagamento(id, data) {
  const { id_pedido, forma_pagamento, status_pagamento, data_pagamento, valor_pago } = data;
  const result = await query(
    `UPDATE pagamentos
     SET id_pedido = $1,
         forma_pagamento = $2,
         status_pagamento = $3,
         data_pagamento = $4,
         valor_pago = $5
     WHERE id_pagamento = $6
     RETURNING *`,
    [id_pedido, forma_pagamento, status_pagamento, data_pagamento, valor_pago, id]
  );
  return result.rows[0] || null;
}

async function deletePagamento(id) {
  const result = await query(
    'DELETE FROM pagamentos WHERE id_pagamento = $1 RETURNING *',
    [id]
  );
  return result.rows[0] || null;
}

module.exports = {
  listPagamentos,
  getPagamentoById,
  createPagamento,
  updatePagamento,
  deletePagamento,
};
