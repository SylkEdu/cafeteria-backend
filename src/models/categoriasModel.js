const { query } = require('../config/database');

async function listCategorias() {
  const result = await query('SELECT * FROM categorias ORDER BY id_categoria');
  return result.rows;
}

async function getCategoriaById(id) {
  const result = await query('SELECT * FROM categorias WHERE id_categoria = $1', [id]);
  return result.rows[0] || null;
}

async function createCategoria({ nome, descricao }) {
  const result = await query(
    `INSERT INTO categorias (nome, descricao)
     VALUES ($1, $2)
     RETURNING *`,
    [nome, descricao]
  );
  return result.rows[0];
}

async function updateCategoria(id, { nome, descricao }) {
  const result = await query(
    `UPDATE categorias
     SET nome = $1,
         descricao = $2
     WHERE id_categoria = $3
     RETURNING *`,
    [nome, descricao, id]
  );
  return result.rows[0] || null;
}

async function deleteCategoria(id) {
  const result = await query(
    'DELETE FROM categorias WHERE id_categoria = $1 RETURNING *',
    [id]
  );
  return result.rows[0] || null;
}

module.exports = {
  listCategorias,
  getCategoriaById,
  createCategoria,
  updateCategoria,
  deleteCategoria,
};
