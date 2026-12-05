const config = require('../config');

// Runs when no route matched the request.
function notFound(req, res) {
  res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Route not found' } });
}

// Runs when any route throws an error. Express 5 also sends errors from
// async functions here automatically.
function errorHandler(err, req, res, next) {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({
    error: {
      code: err.code || 'INTERNAL_ERROR',
      // Never leak internal details to clients in production.
      message: status === 500 && config.env === 'production' ? 'Something went wrong' : err.message,
    },
  });
}

module.exports = { notFound, errorHandler };
