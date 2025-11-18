// index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false, // necessário para Neon
  },
});

// Helper para queries
async function query(sql, params = []) {
  const client = await pool.connect();
  try {
    const res = await client.query(sql, params);
    return res;
  } finally {
    client.release();
  }
}

// ---------- HEALTH CHECK ----------
app.get('/health', async (req, res) => {
  try {
    const result = await query('SELECT NOW() as now');
    res.json({ status: 'ok', db_time: result.rows[0].now });
  } catch (err) {
    console.error('Erro /health:', err);
    res.status(500).json({ status: 'error', message: 'DB connection failed' });
  }
});

// ---------- CLIENTES ----------

// GET /clientes
app.get('/clientes', async (req, res) => {
  try {
    const result = await query('SELECT * FROM clientes ORDER BY id_cliente');
    res.json(result.rows);
  } catch (err) {
    console.error('Erro GET /clientes:', err);
    res.status(500).json({ error: 'Erro ao listar clientes' });
  }
});

// GET /clientes/:id
app.get('/clientes/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query(
      'SELECT * FROM clientes WHERE id_cliente = $1',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Cliente não encontrado' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Erro GET /clientes/:id:', err);
    res.status(500).json({ error: 'Erro ao buscar cliente' });
  }
});

// POST /clientes
app.post('/clientes', async (req, res) => {
  const { nome_completo, email, telefone } = req.body;
  try {
    const result = await query(
      `INSERT INTO clientes (nome_completo, email, telefone)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [nome_completo, email, telefone]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Erro POST /clientes:', err);
    res.status(500).json({ error: 'Erro ao criar cliente' });
  }
});

// PUT /clientes/:id
app.put('/clientes/:id', async (req, res) => {
  const { id } = req.params;
  const { nome_completo, email, telefone } = req.body;
  try {
    const result = await query(
      `UPDATE clientes
       SET nome_completo = $1,
           email = $2,
           telefone = $3
       WHERE id_cliente = $4
       RETURNING *`,
      [nome_completo, email, telefone, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Cliente não encontrado' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Erro PUT /clientes/:id:', err);
    res.status(500).json({ error: 'Erro ao atualizar cliente' });
  }
});

// DELETE /clientes/:id
app.delete('/clientes/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query(
      'DELETE FROM clientes WHERE id_cliente = $1 RETURNING *',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Cliente não encontrado' });
    }
    res.json({ message: 'Cliente excluído com sucesso' });
  } catch (err) {
    console.error('Erro DELETE /clientes/:id:', err);
    res.status(500).json({ error: 'Erro ao excluir cliente (verifique relacionamentos)' });
  }
});

// ---------- ENDERECOS ----------

app.get('/enderecos', async (req, res) => {
  try {
    const result = await query('SELECT * FROM enderecos ORDER BY id_endereco');
    res.json(result.rows);
  } catch (err) {
    console.error('Erro GET /enderecos:', err);
    res.status(500).json({ error: 'Erro ao listar endereços' });
  }
});

app.get('/enderecos/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query(
      'SELECT * FROM enderecos WHERE id_endereco = $1',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Endereço não encontrado' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Erro GET /enderecos/:id:', err);
    res.status(500).json({ error: 'Erro ao buscar endereço' });
  }
});

app.post('/enderecos', async (req, res) => {
  const {
    id_cliente,
    logradouro,
    numero,
    complemento,
    bairro,
    cidade,
    estado,
    cep,
  } = req.body;

  try {
    const result = await query(
      `INSERT INTO enderecos
       (id_cliente, logradouro, numero, complemento, bairro, cidade, estado, cep)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
       RETURNING *`,
      [id_cliente, logradouro, numero, complemento, bairro, cidade, estado, cep]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Erro POST /enderecos:', err);
    res.status(500).json({ error: 'Erro ao criar endereço' });
  }
});

app.put('/enderecos/:id', async (req, res) => {
  const { id } = req.params;
  const {
    id_cliente,
    logradouro,
    numero,
    complemento,
    bairro,
    cidade,
    estado,
    cep,
  } = req.body;

  try {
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
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Endereço não encontrado' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Erro PUT /enderecos/:id:', err);
    res.status(500).json({ error: 'Erro ao atualizar endereço' });
  }
});

app.delete('/enderecos/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query(
      'DELETE FROM enderecos WHERE id_endereco = $1 RETURNING *',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Endereço não encontrado' });
    }
    res.json({ message: 'Endereço excluído com sucesso' });
  } catch (err) {
    console.error('Erro DELETE /enderecos/:id:', err);
    res.status(500).json({ error: 'Erro ao excluir endereço (verifique relacionamentos)' });
  }
});

// ---------- CATEGORIAS ----------

app.get('/categorias', async (req, res) => {
  try {
    const result = await query('SELECT * FROM categorias ORDER BY id_categoria');
    res.json(result.rows);
  } catch (err) {
    console.error('Erro GET /categorias:', err);
    res.status(500).json({ error: 'Erro ao listar categorias' });
  }
});

app.get('/categorias/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query(
      'SELECT * FROM categorias WHERE id_categoria = $1',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Categoria não encontrada' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Erro GET /categorias/:id:', err);
    res.status(500).json({ error: 'Erro ao buscar categoria' });
  }
});

app.post('/categorias', async (req, res) => {
  const { nome, descricao } = req.body;
  try {
    const result = await query(
      `INSERT INTO categorias (nome, descricao)
       VALUES ($1, $2)
       RETURNING *`,
      [nome, descricao]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Erro POST /categorias:', err);
    res.status(500).json({ error: 'Erro ao criar categoria' });
  }
});

app.put('/categorias/:id', async (req, res) => {
  const { id } = req.params;
  const { nome, descricao } = req.body;
  try {
    const result = await query(
      `UPDATE categorias
       SET nome = $1,
           descricao = $2
       WHERE id_categoria = $3
       RETURNING *`,
      [nome, descricao, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Categoria não encontrada' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Erro PUT /categorias/:id:', err);
    res.status(500).json({ error: 'Erro ao atualizar categoria' });
  }
});

app.delete('/categorias/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query(
      'DELETE FROM categorias WHERE id_categoria = $1 RETURNING *',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Categoria não encontrada' });
    }
    res.json({ message: 'Categoria excluída com sucesso' });
  } catch (err) {
    console.error('Erro DELETE /categorias/:id:', err);
    res.status(500).json({ error: 'Erro ao excluir categoria (verifique relacionamentos)' });
  }
});

// ---------- PRODUTOS ----------

app.get('/produtos', async (req, res) => {
  try {
    const result = await query(
      `SELECT p.*, c.nome AS categoria_nome
       FROM produtos p
       LEFT JOIN categorias c ON c.id_categoria = p.id_categoria
       ORDER BY p.id_produto`
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Erro GET /produtos:', err);
    res.status(500).json({ error: 'Erro ao listar produtos' });
  }
});

app.get('/produtos/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query(
      `SELECT p.*, c.nome AS categoria_nome
       FROM produtos p
       LEFT JOIN categorias c ON c.id_categoria = p.id_categoria
       WHERE p.id_produto = $1`,
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Erro GET /produtos/:id:', err);
    res.status(500).json({ error: 'Erro ao buscar produto' });
  }
});

app.post('/produtos', async (req, res) => {
  const {
    id_categoria,
    nome,
    descricao,
    preco,
    estoque,
    ativo = true,
  } = req.body;

  try {
    const result = await query(
      `INSERT INTO produtos
       (id_categoria, nome, descricao, preco, estoque, ativo)
       VALUES ($1,$2,$3,$4,$5,$6)
       RETURNING *`,
      [id_categoria, nome, descricao, preco, estoque, ativo]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Erro POST /produtos:', err);
    res.status(500).json({ error: 'Erro ao criar produto' });
  }
});

app.put('/produtos/:id', async (req, res) => {
  const { id } = req.params;
  const {
    id_categoria,
    nome,
    descricao,
    preco,
    estoque,
    ativo,
  } = req.body;

  try {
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
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Erro PUT /produtos/:id:', err);
    res.status(500).json({ error: 'Erro ao atualizar produto' });
  }
});

app.delete('/produtos/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query(
      'DELETE FROM produtos WHERE id_produto = $1 RETURNING *',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }
    res.json({ message: 'Produto excluído com sucesso' });
  } catch (err) {
    console.error('Erro DELETE /produtos/:id:', err);
    res.status(500).json({ error: 'Erro ao excluir produto (verifique relacionamentos)' });
  }
});

// ---------- PEDIDOS ----------

app.get('/pedidos', async (req, res) => {
  try {
    const result = await query(
      `SELECT p.*, c.nome_completo AS cliente_nome
       FROM pedidos p
       LEFT JOIN clientes c ON c.id_cliente = p.id_cliente
       ORDER BY p.id_pedido`
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Erro GET /pedidos:', err);
    res.status(500).json({ error: 'Erro ao listar pedidos' });
  }
});

app.get('/pedidos/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const pedidoResult = await query(
      `SELECT p.*, c.nome_completo AS cliente_nome
       FROM pedidos p
       LEFT JOIN clientes c ON c.id_cliente = p.id_cliente
       WHERE p.id_pedido = $1`,
      [id]
    );
    if (pedidoResult.rows.length === 0) {
      return res.status(404).json({ error: 'Pedido não encontrado' });
    }

    const itensResult = await query(
      `SELECT i.*, pr.nome AS produto_nome
       FROM itens_pedido i
       LEFT JOIN produtos pr ON pr.id_produto = i.id_produto
       WHERE i.id_pedido = $1`,
      [id]
    );

    const pedido = pedidoResult.rows[0];
    pedido.itens = itensResult.rows;

    res.json(pedido);
  } catch (err) {
    console.error('Erro GET /pedidos/:id:', err);
    res.status(500).json({ error: 'Erro ao buscar pedido' });
  }
});

app.post('/pedidos', async (req, res) => {
  const { id_cliente, id_endereco, status = 'ABERTO', valor_total = 0 } = req.body;

  try {
    const result = await query(
      `INSERT INTO pedidos
       (id_cliente, id_endereco, status, valor_total)
       VALUES ($1,$2,$3,$4)
       RETURNING *`,
      [id_cliente, id_endereco, status, valor_total]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Erro POST /pedidos:', err);
    res.status(500).json({ error: 'Erro ao criar pedido' });
  }
});

app.put('/pedidos/:id', async (req, res) => {
  const { id } = req.params;
  const { id_cliente, id_endereco, status, valor_total } = req.body;

  try {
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
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Pedido não encontrado' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Erro PUT /pedidos/:id:', err);
    res.status(500).json({ error: 'Erro ao atualizar pedido' });
  }
});

app.delete('/pedidos/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query(
      'DELETE FROM pedidos WHERE id_pedido = $1 RETURNING *',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Pedido não encontrado' });
    }
    res.json({ message: 'Pedido excluído com sucesso' });
  } catch (err) {
    console.error('Erro DELETE /pedidos/:id:', err);
    res.status(500).json({ error: 'Erro ao excluir pedido (verifique itens/pagamento)' });
  }
});

// ---------- ITENS_PEDIDO ----------

app.get('/itens-pedido', async (req, res) => {
  try {
    const result = await query(
      `SELECT i.*, pr.nome AS produto_nome
       FROM itens_pedido i
       LEFT JOIN produtos pr ON pr.id_produto = i.id_produto
       ORDER BY i.id_item_pedido`
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Erro GET /itens-pedido:', err);
    res.status(500).json({ error: 'Erro ao listar itens de pedido' });
  }
});

app.get('/itens-pedido/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query(
      `SELECT i.*, pr.nome AS produto_nome
       FROM itens_pedido i
       LEFT JOIN produtos pr ON pr.id_produto = i.id_produto
       WHERE i.id_item_pedido = $1`,
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Item de pedido não encontrado' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Erro GET /itens-pedido/:id:', err);
    res.status(500).json({ error: 'Erro ao buscar item de pedido' });
  }
});

app.post('/itens-pedido', async (req, res) => {
  const { id_pedido, id_produto, quantidade, valor_unitario } = req.body;
  const valor_total_item = quantidade * valor_unitario;

  try {
    const result = await query(
      `INSERT INTO itens_pedido
       (id_pedido, id_produto, quantidade, valor_unitario, valor_total_item)
       VALUES ($1,$2,$3,$4,$5)
       RETURNING *`,
      [id_pedido, id_produto, quantidade, valor_unitario, valor_total_item]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Erro POST /itens-pedido:', err);
    res.status(500).json({ error: 'Erro ao criar item de pedido' });
  }
});

app.put('/itens-pedido/:id', async (req, res) => {
  const { id } = req.params;
  const { id_pedido, id_produto, quantidade, valor_unitario } = req.body;
  const valor_total_item = quantidade * valor_unitario;

  try {
    const result = await query(
      `UPDATE itens_pedido
       SET id_pedido = $1,
           id_produto = $2,
           quantidade = $3,
           valor_unitario = $4,
           valor_total_item = $5
       WHERE id_item_pedido = $6
       RETURNING *`,
      [id_pedido, id_produto, quantidade, valor_unitario, valor_total_item, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Item de pedido não encontrado' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Erro PUT /itens-pedido/:id:', err);
    res.status(500).json({ error: 'Erro ao atualizar item de pedido' });
  }
});

app.delete('/itens-pedido/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query(
      'DELETE FROM itens_pedido WHERE id_item_pedido = $1 RETURNING *',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Item de pedido não encontrado' });
    }
    res.json({ message: 'Item de pedido excluído com sucesso' });
  } catch (err) {
    console.error('Erro DELETE /itens-pedido/:id:', err);
    res.status(500).json({ error: 'Erro ao excluir item de pedido' });
  }
});

// ---------- PAGAMENTOS ----------

app.get('/pagamentos', async (req, res) => {
  try {
    const result = await query(
      `SELECT pg.*, p.status AS status_pedido
       FROM pagamentos pg
       LEFT JOIN pedidos p ON p.id_pedido = pg.id_pedido
       ORDER BY pg.id_pagamento`
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Erro GET /pagamentos:', err);
    res.status(500).json({ error: 'Erro ao listar pagamentos' });
  }
});

app.get('/pagamentos/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query(
      `SELECT pg.*, p.status AS status_pedido
       FROM pagamentos pg
       LEFT JOIN pedidos p ON p.id_pedido = pg.id_pedido
       WHERE pg.id_pagamento = $1`,
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Pagamento não encontrado' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Erro GET /pagamentos/:id:', err);
    res.status(500).json({ error: 'Erro ao buscar pagamento' });
  }
});

app.post('/pagamentos', async (req, res) => {
  const {
    id_pedido,
    forma_pagamento,
    status_pagamento = 'PENDENTE',
    data_pagamento,
    valor_pago,
  } = req.body;

  try {
    const result = await query(
      `INSERT INTO pagamentos
       (id_pedido, forma_pagamento, status_pagamento, data_pagamento, valor_pago)
       VALUES ($1,$2,$3,$4,$5)
       RETURNING *`,
      [id_pedido, forma_pagamento, status_pagamento, data_pagamento, valor_pago]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Erro POST /pagamentos:', err);
    res.status(500).json({ error: 'Erro ao criar pagamento' });
  }
});

app.put('/pagamentos/:id', async (req, res) => {
  const { id } = req.params;
  const {
    id_pedido,
    forma_pagamento,
    status_pagamento,
    data_pagamento,
    valor_pago,
  } = req.body;

  try {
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
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Pagamento não encontrado' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Erro PUT /pagamentos/:id:', err);
    res.status(500).json({ error: 'Erro ao atualizar pagamento' });
  }
});

app.delete('/pagamentos/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query(
      'DELETE FROM pagamentos WHERE id_pagamento = $1 RETURNING *',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Pagamento não encontrado' });
    }
    res.json({ message: 'Pagamento excluído com sucesso' });
  } catch (err) {
    console.error('Erro DELETE /pagamentos/:id:', err);
    res.status(500).json({ error: 'Erro ao excluir pagamento' });
  }
});

// ---------- START SERVER ----------
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log('API rodando na porta', port);
});
