const { query } = require('../config/database');

async function listEnderecos() {
  const result = await query('SELECT * FROM enderecos ORDER BY id_endereco');
  return result.rows;
}

async function getEnderecoById(id) {
  const result = await query('SELECT * FROM enderecos WHERE id_endereco = $1', [id]);
  return result.rows[0] || null;
}

async function createEndereco(data) {
  const {
    id_cliente,
    logradouro,
    numero,
    complemento,
    bairro,
    cidade,
    estado,
    cep,
  } = data;

  const result = await query(
    `INSERT INTO enderecos
     (id_cliente, logradouro, numero, complemento, bairro, cidade, estado, cep)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
     RETURNING *`,
    [id_cliente, logradouro, numero, complemento, bairro, cidade, estado, cep]
  );

  return result.rows[0];
}

async function updateEndereco(id, data) {
  const {
    id_cliente,
    logradouro,
    numero,
    complemento,
    bairro,
    cidade,
    estado,
    cep,
  } = data;

  const result = await query(
    `UPDATE enderecos
     SET id_cliente = $1,
         logradouro = $2,
         numero = $3,
         complemento = $4,
         bairro = $5,
         cidade = $6,
         estado = $7,
         cep = $8
     WHERE id_endereco = $9
     RETURNING *`,
    [id_cliente, logradouro, numero, complemento, bairro, cidade, estado, cep, id]
  );

  return result.rows[0] || null;
}

async function deleteEndereco(id) {
  const result = await query(
    'DELETE FROM enderecos WHERE id_endereco = $1 RETURNING *',
    [id]
  );
  return result.rows[0] || null;
}

module.exports = {
  listEnderecos,
  getEnderecoById,
  createEndereco,
  updateEndereco,
  deleteEndereco,
};
