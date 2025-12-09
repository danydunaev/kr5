/**
 * Middleware для логирования HTTP-запросов
 */
const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.url;
  const ip = req.ip || req.connection.remoteAddress;
  
  console.log(`[${timestamp}] ${method} ${url} - IP: ${ip}`);
  
  // Логирование параметров запроса
  if (Object.keys(req.query).length > 0) {
    console.log('  Query params:', req.query);
  }
  
  if (Object.keys(req.params).length > 0) {
    console.log('  Route params:', req.params);
  }
  
  if (req.body && Object.keys(req.body).length > 0) {
    console.log('  Body:', req.body);
  }
  
  next();
};

module.exports = logger;
