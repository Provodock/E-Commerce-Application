require('dotenv').config();

const createApp = require('./src/app');
const { sequelize } = require('./src/models');
const logger = require('./src/config/logger');

const PORT = parseInt(process.env.PORT, 10) || 8080;

async function start() {
  try {
    // Authenticate and sync database (auto-apply migrations)
    await sequelize.authenticate();
    logger.info('Database connection established successfully');

    await sequelize.sync({ alter: false });
    logger.info('Database schema synchronized (migrations applied)');

    // Start the HTTP server
    const server = app.listen(PORT, () => {
      logger.info(`E-commerce server is running on port ${PORT}`);
    });

    // ──────────────────────────────────────────────
    // Graceful Shutdown (SIGTERM / SIGINT)
    // ──────────────────────────────────────────────
    const shutdown = async (signal) => {
      logger.info(`${signal} received. Starting graceful shutdown...`);

      // 1. Stop accepting new connections and finish in-flight requests
      server.close(async () => {
        logger.info('HTTP server closed. No longer accepting connections.');

        try {
          // 2. Close all database connections
          await sequelize.close();
          logger.info('Database connections closed.');
        } catch (err) {
          logger.error('Error closing database connections', { error: err.message });
        }

        // 3. Exit with code 0
        logger.info('Graceful shutdown complete. Exiting.');
        process.exit(0);
      });

      // Force shutdown after 30 seconds if server.close hangs
      setTimeout(() => {
        logger.error('Forced shutdown — could not finish in time');
        process.exit(1);
      }, 30000);
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));

  } catch (error) {
    logger.error('Failed to start application', { error: error.message });
    process.exit(1);
  }
}

const app = createApp();
start();
