const healthModel = require('../models/healthModel');

async function healthCheck(req, res) {
  try {
    const status = await healthModel.getStatus();
    res.json({ status: 'ok', db_time: status.now });
  } catch (error) {
    console.error('Erro /health:', error);
    res.status(500).json({ status: 'error', message: 'DB connection failed' });
  }
}

module.exports = { healthCheck };
