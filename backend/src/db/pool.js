// A "pool" keeps a few database connections open and reuses them,
// which is much faster than opening a new connection for every request.
const { Pool } = require('pg');
const config = require('../config');

const pool = new Pool({ connectionString: config.databaseUrl });

// If an idle connection breaks, log it instead of crashing the whole app.
pool.on('error', (err) => {
  console.error('Unexpected PostgreSQL pool error:', err.message);
});

// Simple helper for one-off queries. Always pass values in the params array
// (never build SQL by joining strings) so SQL injection is impossible.
function query(text, params) {
  return pool.query(text, params);
}

// Transaction helper: runs several queries as ONE all-or-nothing unit.
// We will use this later for capacity checks, registrations and payments.
async function withTransaction(callback) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await callback(client);
    await client.query('COMMIT');
    return result;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

module.exports = { pool, query, withTransaction };
