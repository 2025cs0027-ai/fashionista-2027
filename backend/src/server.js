// Entry point: starts the HTTP server.
const config = require('./config');
const app = require('./app');
const { pool } = require('./db/pool');

const server = app.listen(config.port, () => {
  console.log(`FASHIONISTA backend running on http://localhost:${config.port} (${config.env})`);
});

// Shut down cleanly when you press Ctrl+C.
function shutdown() {
  server.close(() => pool.end().then(() => process.exit(0)));
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
