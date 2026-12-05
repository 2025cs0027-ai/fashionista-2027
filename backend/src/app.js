// Builds the Express app (routes + middleware) WITHOUT starting the server.
// Keeping this separate from server.js makes the app easy to test.
const express = require('express');
const healthRoutes = require('./modules/health/health.routes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(express.json()); // lets routes read JSON request bodies

app.use('/health', healthRoutes);

app.use(notFound);      // must come after all routes
app.use(errorHandler);  // must be last

module.exports = app;
