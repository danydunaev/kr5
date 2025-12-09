const chatBot = require('../models/chatBot');

/**
 * Контроллер для обработки запросов к чат-боту
 */

// POST /api/chat/message - отправить сообщение боту
exports.sendMessage = (req, res) => {
  try {
    const { message } = req.body;
    const userId = req.query.userId || req.body.userId || 'anonymous';
    
    const response = chatBot.processMessage(message, userId);
    
    res.status(200).json({
      success: true,
      data: {
        userMessage: message,
        botResponse: response.message,
        responseType: response.responseType,
        timestamp: response.timestamp
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// GET /api/chat/history - получить историю сообщений
exports.getHistory = (req, res) => {
  try {
    const { limit, userId } = req.query;
    const parsedLimit = limit ? parseInt(limit) : null;
    
    const history = chatBot.getHistory(parsedLimit, userId);
    
    res.status(200).json({
      success: true,
      count: history.length,
      data: history
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// GET /api/chat/history/:id - получить конкретное сообщение
exports.getMessageById = (req, res) => {
  try {
    const messageId = parseInt(req.params.id);
    const history = chatBot.getHistory();
    const message = history.find(m => m.id === messageId);
    
    if (!message) {
      return res.status(404).json({
        success: false,
        error: 'Сообщение не найдено'
      });
    }
    
    res.status(200).json({
      success: true,
      data: message
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// DELETE /api/chat/history - очистить историю
exports.clearHistory = (req, res) => {
  try {
    const { userId } = req.query;
    chatBot.clearHistory(userId);
    
    res.status(200).json({
      success: true,
      message: userId 
        ? `История пользователя ${userId} очищена` 
        : 'Вся история очищена'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// GET /api/chat/stats - получить статистику
exports.getStats = (req, res) => {
  try {
    const stats = chatBot.getStats();
    
    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};
