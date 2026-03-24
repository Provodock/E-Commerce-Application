const express = require('express');
const healthRouter = require('./routes/health');
const productsRouter = require('./routes/products');
const ordersRouter = require('./routes/orders');
const logger = require('./config/logger');

function createApp() {
  const app = express();

  app.use(express.json());

  // Routes
  app.use('/', healthRouter);
  app.use('/api/products', productsRouter);
  app.use('/api/orders', ordersRouter);

  // Global error handler
  app.use((err, req, res, _next) => {
    logger.error('Unhandled error', { error: err.message, stack: err.stack });
    res.status(500).json({ error: 'Internal server error' });
  });

  return app;
}

module.exports = createApp;
