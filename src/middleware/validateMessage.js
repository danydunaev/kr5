/**
 * Middleware для валидации сообщений чата
 */
const validateMessage = (req, res, next) => {
  const { message } = req.body;
  
  // Проверка наличия сообщения
  if (!message) {
    return res.status(400).json({
      error: 'Validation Error',
      message: 'Поле "message" обязательно для заполнения'
    });
  }
  
  // Проверка типа данных
  if (typeof message !== 'string') {
    return res.status(400).json({
      error: 'Validation Error',
      message: 'Поле "message" должно быть строкой'
    });
  }
  
  // Проверка длины сообщения
  const trimmedMessage = message.trim();
  if (trimmedMessage.length === 0) {
    return res.status(400).json({
      error: 'Validation Error',
      message: 'Сообщение не может быть пустым'
    });
  }
  
  if (trimmedMessage.length > 500) {
    return res.status(400).json({
      error: 'Validation Error',
      message: 'Сообщение слишком длинное (максимум 500 символов)'
    });
  }
  
  // Очистка сообщения от лишних пробелов
  req.body.message = trimmedMessage;
  
  next();
};

module.exports = validateMessage;
