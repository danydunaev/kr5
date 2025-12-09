/**
 * Middleware для обработки ошибок
 */
const errorHandler = (err, req, res, next) => {
  console.error('❌ Ошибка:', err.message);
  console.error(err.stack);
  
  const statusCode = err.statusCode || 500;
  
  res.status(statusCode).json({
    error: err.name || 'Error',
    message: err.message || 'Внутренняя ошибка сервера',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

module.exports = errorHandler;
