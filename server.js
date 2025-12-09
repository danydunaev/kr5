const express = require('express');
const path = require('path');
const chatRoutes = require('./src/routes/chatRoutes');
const logger = require('./src/middleware/logger');
const errorHandler = require('./src/middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware для парсинга JSON и URL-encoded данных
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Собственный middleware для логирования
app.use(logger);

// Раздача статических файлов
app.use(express.static(path.join(__dirname, 'public')));

// Подключение маршрутов
app.use('/api/chat', chatRoutes);

// Главная страница
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Обработка 404
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Not Found',
    message: 'Запрошенный ресурс не найден'
  });
});

// Middleware для обработки ошибок
app.use(errorHandler);

// Запуск сервера
app.listen(PORT, () => {
  console.log(`🚀 Сервер запущен на http://localhost:${PORT}`);
  console.log(`📝 Чат-бот готов к работе!`);
});

module.exports = app;
