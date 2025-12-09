/**
 * Модель чат-бота с локальной логикой обработки сообщений
 */

class ChatBot {
  constructor() {
    // История сообщений
    this.conversations = [];
    
    // База знаний чат-бота
    this.knowledgeBase = {
      // Приветствия
      greetings: ['привет', 'здравствуй', 'добрый день', 'добрый вечер', 'доброе утро', 'хай', 'hi', 'hello'],
      
      // Прощания
      farewells: ['пока', 'до свидания', 'увидимся', 'bye', 'goodbye'],
      
      // Благодарности
      thanks: ['спасибо', 'благодарю', 'thanks', 'thank you'],
      
      // Вопросы о состоянии
      howAreYou: ['как дела', 'как ты', 'что нового', 'как поживаешь'],
      
      // Вопросы о боте
      aboutBot: ['кто ты', 'что ты', 'твое имя', 'как тебя зовут', 'кто ты такой'],
      
      // Помощь
      help: ['помощь', 'помоги', 'что ты умеешь', 'команды', 'функции'],
      
      // Погода
      weather: ['погода', 'какая погода', 'температура'],
      
      // Время
      time: ['время', 'который час', 'сколько времени'],
      
      // Дата
      date: ['дата', 'какое число', 'какой день'],
      
      // Шутки
      jokes: ['расскажи шутку', 'анекдот', 'пошути', 'joke'],
      
      // Советы
      advice: ['совет', 'посоветуй', 'что делать'],
    };
    
    // Ответы бота
    this.responses = {
      greetings: [
        'Привет! Как я могу тебе помочь?',
        'Здравствуй! Чем могу быть полезен?',
        'Привет! Рад тебя видеть! 😊',
        'Добро пожаловать! Готов к общению!'
      ],
      farewells: [
        'До свидания! Было приятно пообщаться!',
        'Пока! Обращайся, если что-то нужно!',
        'До встречи! Удачи! 👋',
        'Всего хорошего! Возвращайся!'
      ],
      thanks: [
        'Пожалуйста! Рад помочь!',
        'Не за что! Обращайся!',
        'Всегда рад помочь! 😊',
        'На здоровье!'
      ],
      howAreYou: [
        'У меня все отлично! Спасибо, что спросил!',
        'Прекрасно работаю и готов помогать!',
        'Все супер! Как у тебя дела?',
        'Отлично! Готов к новым задачам!'
      ],
      aboutBot: [
        'Я чат-бот, созданный на Express.js. Моя задача - помогать тебе и отвечать на вопросы!',
        'Меня зовут БотИк! Я умный помощник на базе Node.js и Express.',
        'Я интеллектуальный чат-бот. Могу отвечать на вопросы, шутить и многое другое!',
        'Я твой виртуальный помощник, работающий на Express.js!'
      ],
      help: [
        'Я могу:\n• Отвечать на приветствия\n• Шутить\n• Показывать время и дату\n• Давать советы\n• Общаться на разные темы\n\nПросто напиши мне что-нибудь!',
        'Вот что я умею:\n✓ Приветствовать\n✓ Рассказывать шутки\n✓ Показывать время\n✓ Давать советы\n✓ Поддерживать беседу\n\nПопробуй!',
      ],
      jokes: [
        'Почему программисты путают Хэллоуин и Рождество? Потому что Oct 31 = Dec 25! 😄',
        'Как программист чистит зубы? Git commit, Git brush, Git push! 🪥',
        'Сколько программистов нужно, чтобы вкрутить лампочку? Ни одного, это аппаратная проблема! 💡',
        'Что говорит программист, когда уходит из дома? console.log("Пока!")! 👋',
        'Почему Java-разработчики носят очки? Потому что не видят C# ! 🤓'
      ],
      advice: [
        'Совет дня: Пиши чистый код, как будто его будет поддерживать психопат, который знает, где ты живешь!',
        'Мой совет: Делай коммиты чаще, чем пьешь кофе!',
        'Помни: Лучший код - это тот, который не нужно писать!',
        'Совет: Всегда документируй свой код. Через полгода ты сам себе будешь благодарен!',
        'Не забывай делать перерывы! Здоровье важнее дедлайнов!'
      ],
      default: [
        'Интересно! Расскажи подробнее.',
        'Понял тебя! Что еще тебя интересует?',
        'Хороший вопрос! Давай обсудим это.',
        'Я пока не совсем понял. Можешь перефразировать?',
        'Это интересная тема! Хочешь узнать что-то конкретное?'
      ]
    };
  }

  /**
   * Получить случайный элемент из массива
   */
  getRandomResponse(responses) {
    return responses[Math.floor(Math.random() * responses.length)];
  }

  /**
   * Проверить, содержит ли сообщение ключевые слова
   */
  containsKeywords(message, keywords) {
    const lowerMessage = message.toLowerCase();
    return keywords.some(keyword => lowerMessage.includes(keyword));
  }

  /**
   * Обработать сообщение и получить ответ
   */
  processMessage(userMessage, userId = 'anonymous') {
    const timestamp = new Date().toISOString();
    
    // Сохраняем сообщение в историю
    const messageEntry = {
      id: this.conversations.length + 1,
      userId,
      message: userMessage,
      timestamp,
      type: 'user'
    };
    this.conversations.push(messageEntry);

    // Определяем тип сообщения и генерируем ответ
    let botResponse;
    let responseType = 'default';

    if (this.containsKeywords(userMessage, this.knowledgeBase.greetings)) {
      botResponse = this.getRandomResponse(this.responses.greetings);
      responseType = 'greeting';
    } 
    else if (this.containsKeywords(userMessage, this.knowledgeBase.farewells)) {
      botResponse = this.getRandomResponse(this.responses.farewells);
      responseType = 'farewell';
    }
    else if (this.containsKeywords(userMessage, this.knowledgeBase.thanks)) {
      botResponse = this.getRandomResponse(this.responses.thanks);
      responseType = 'thanks';
    }
    else if (this.containsKeywords(userMessage, this.knowledgeBase.howAreYou)) {
      botResponse = this.getRandomResponse(this.responses.howAreYou);
      responseType = 'status';
    }
    else if (this.containsKeywords(userMessage, this.knowledgeBase.aboutBot)) {
      botResponse = this.getRandomResponse(this.responses.aboutBot);
      responseType = 'about';
    }
    else if (this.containsKeywords(userMessage, this.knowledgeBase.help)) {
      botResponse = this.getRandomResponse(this.responses.help);
      responseType = 'help';
    }
    else if (this.containsKeywords(userMessage, this.knowledgeBase.jokes)) {
      botResponse = this.getRandomResponse(this.responses.jokes);
      responseType = 'joke';
    }
    else if (this.containsKeywords(userMessage, this.knowledgeBase.advice)) {
      botResponse = this.getRandomResponse(this.responses.advice);
      responseType = 'advice';
    }
    else if (this.containsKeywords(userMessage, this.knowledgeBase.time)) {
      const now = new Date();
      botResponse = `Сейчас ${now.toLocaleTimeString('ru-RU')}`;
      responseType = 'time';
    }
    else if (this.containsKeywords(userMessage, this.knowledgeBase.date)) {
      const now = new Date();
      botResponse = `Сегодня ${now.toLocaleDateString('ru-RU', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })}`;
      responseType = 'date';
    }
    else if (this.containsKeywords(userMessage, this.knowledgeBase.weather)) {
      botResponse = 'К сожалению, у меня нет доступа к актуальным данным о погоде. Но могу посоветовать проверить погоду в твоем любимом приложении! ☀️🌧️';
      responseType = 'weather';
    }
    else {
      botResponse = this.getRandomResponse(this.responses.default);
      responseType = 'default';
    }

    // Сохраняем ответ бота в историю
    const botEntry = {
      id: this.conversations.length + 1,
      userId: 'bot',
      message: botResponse,
      timestamp: new Date().toISOString(),
      type: 'bot',
      responseType
    };
    this.conversations.push(botEntry);

    return {
      message: botResponse,
      responseType,
      timestamp: botEntry.timestamp
    };
  }

  /**
   * Получить историю сообщений
   */
  getHistory(limit = null, userId = null) {
    let history = this.conversations;
    
    if (userId) {
      history = history.filter(entry => 
        entry.userId === userId || entry.userId === 'bot'
      );
    }
    
    if (limit) {
      history = history.slice(-limit);
    }
    
    return history;
  }

  /**
   * Очистить историю
   */
  clearHistory(userId = null) {
    if (userId) {
      this.conversations = this.conversations.filter(entry => 
        entry.userId !== userId && entry.userId !== 'bot'
      );
    } else {
      this.conversations = [];
    }
  }

  /**
   * Получить статистику
   */
  getStats() {
    const totalMessages = this.conversations.length;
    const userMessages = this.conversations.filter(m => m.type === 'user').length;
    const botMessages = this.conversations.filter(m => m.type === 'bot').length;
    const uniqueUsers = [...new Set(this.conversations
      .filter(m => m.type === 'user')
      .map(m => m.userId))].length;

    return {
      totalMessages,
      userMessages,
      botMessages,
      uniqueUsers,
      averageResponseTime: '< 1ms'
    };
  }
}

// Экспортируем синглтон
module.exports = new ChatBot();
