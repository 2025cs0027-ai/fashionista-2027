const express = require('express');
const { query } = require('../../db/pool');

const router = express.Router();

// GET /health -> is the server up, and can it reach PostgreSQL?
router.get('/', async (req, res) => {
  try {
    await query('SELECT 1');
    res.json({ status: 'ok', database: 'up', time: new Date().toISOString() });
  } catch (err) {
    console.error('Health check DB error:', err.message);
    res.status(503).json({ status: 'degraded', database: 'down' });
  }
});

module.exports = router;
