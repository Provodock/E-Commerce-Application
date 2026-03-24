const { Router } = require('express');
const { sequelize } = require('../models');
const logger = require('../config/logger');

const router = Router();

router.get('/health', async (req, res) => {
  try {
    await sequelize.authenticate();
    logger.info('Health check passed: database connection is active');
    return res.status(200).json({
      status: 'healthy',
      database: 'connected',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Health check failed: database connection is unavailable', {
      error: error.message,
    });
    return res.status(503).json({
      status: 'unhealthy',
      database: 'disconnected',
      timestamp: new Date().toISOString(),
    });
  }
});

module.exports = router;
