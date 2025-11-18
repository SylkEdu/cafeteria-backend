const { query } = require('../config/database');

async function listClientes() {
  const result = await query('SELECT * FROM clientes ORDER BY id_cliente');
  return result.rows;
}

async function getClienteById(id) {
  const result = await query('SELECT * FROM clientes WHERE id_cliente = $1', [id]);
  return result.rows[0] || null;
}

async function createCliente({ nome_completo, email, telefone }) {
  const result = await query(
    `INSERT INTO clientes (nome_completo, email, telefone)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [nome_completo, email, telefone]
  );
  return result.rows[0];
}

async function updateCliente(id, { nome_completo, email, telefone }) {
  const result = await query(
    `UPDATE clientes
     SET nome_completo = $1,
         email = $2,
         telefone = $3
     WHERE id_cliente = $4
     RETURNING *`,
    [nome_completo, email, telefone, id]
  );
  return result.rows[0] || null;
}

async function deleteCliente(id) {
  const result = await query(
    'DELETE FROM clientes WHERE id_cliente = $1 RETURNING *',
    [id]
  );
  return result.rows[0] || null;
}

module.exports = {
  listClientes,
  getClienteById,
  createCliente,
  updateCliente,
  deleteCliente,
};
