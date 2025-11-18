const { query } = require('../config/database');

async function getStatus() {
  const result = await query('SELECT NOW() as now');
  return result.rows[0];
}

module.exports = { getStatus };
