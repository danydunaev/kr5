const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');
const validateMessage = require('../middleware/validateMessage');

/**
 * Маршруты для работы с чат-ботом
 */

// POST /api/chat/message - отправить сообщение боту
router.post('/message', validateMessage, chatController.sendMessage);

// GET /api/chat/history - получить историю сообщений
// Query параметры: ?limit=10&userId=user123
router.get('/history', chatController.getHistory);

// GET /api/chat/history/:id - получить конкретное сообщение по ID
router.get('/history/:id', chatController.getMessageById);

// DELETE /api/chat/history - очистить историю
// Query параметр: ?userId=user123 (опционально)
router.delete('/history', chatController.clearHistory);

// GET /api/chat/stats - получить статистику
router.get('/stats', chatController.getStats);

module.exports = router;
