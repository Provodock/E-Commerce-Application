const winston = require('winston');

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DDTHH:mm:ss.sssZ' }),
    winston.format.printf(({ timestamp, level, message, ...meta }) => {
      const logEntry = {
        timestamp,
        level: level.toUpperCase(),
        message,
        ...meta,
      };
      return JSON.stringify(logEntry);
    })
  ),
  transports: [
    new winston.transports.Console({ stderrLevels: [] }),
  ],
});

module.exports = logger;
