// Конфигурация
const API_BASE = '/api/chat';
let userId = `user_${Math.random().toString(36).substr(2, 9)}`;

// Элементы DOM
const chatForm = document.getElementById('chatForm');
const messageInput = document.getElementById('messageInput');
const chatMessages = document.getElementById('chatMessages');
const charCount = document.getElementById('charCount');

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Приложение загружено');
    console.log('👤 ID пользователя:', userId);
    
    loadStats();
    
    // Обновление счетчика символов
    messageInput.addEventListener('input', () => {
        charCount.textContent = messageInput.value.length;
    });
    
    // Обработка отправки формы
    chatForm.addEventListener('submit', handleSubmit);
});

/**
 * Обработка отправки сообщения
 */
async function handleSubmit(e) {
    e.preventDefault();
    
    const message = messageInput.value.trim();
    if (!message) return;
    
    // Добавляем сообщение пользователя в UI
    addMessageToUI(message, 'user');
    
    // Очищаем поле ввода
    messageInput.value = '';
    charCount.textContent = '0';
    
    // Показываем индикатор печати
    showTypingIndicator();
    
    try {
        // Отправляем сообщение на сервер
        const response = await fetch(`${API_BASE}/message?userId=${userId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message })
        });
        
        const data = await response.json();
        
        // Убираем индикатор печати
        hideTypingIndicator();
        
        if (data.success) {
            // Добавляем ответ бота в UI
            addMessageToUI(data.data.botResponse, 'bot', data.data.responseType);
            
            // Обновляем статистику
            loadStats();
        } else {
            showError('Ошибка при отправке сообщения');
        }
    } catch (error) {
        hideTypingIndicator();
        console.error('Ошибка:', error);
        showError('Не удалось отправить сообщение');
    }
}

/**
 * Добавить сообщение в UI
 */
function addMessageToUI(text, type, responseType = null) {
    // Удаляем приветственное сообщение если оно есть
    const welcomeMessage = document.querySelector('.welcome-message');
    if (welcomeMessage) {
        welcomeMessage.remove();
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    
    const timestamp = new Date().toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit'
    });
    
    let icon = type === 'user' ? '👤' : '🤖';
    
    messageDiv.innerHTML = `
        <div class="message-content">
            <div>${icon} ${text}</div>
            <span class="message-timestamp">${timestamp}</span>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    
    // Прокручиваем вниз
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

/**
 * Показать индикатор печати
 */
function showTypingIndicator() {
    const indicator = document.createElement('div');
    indicator.id = 'typingIndicator';
    indicator.className = 'message bot';
    indicator.innerHTML = `
        <div class="message-content">
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    chatMessages.appendChild(indicator);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

/**
 * Убрать индикатор печати
 */
function hideTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
        indicator.remove();
    }
}

/**
 * Загрузить статистику
 */
async function loadStats() {
    try {
        const response = await fetch(`${API_BASE}/stats`);
        const data = await response.json();
        
        if (data.success) {
            document.getElementById('totalMessages').textContent = data.data.totalMessages;
            document.getElementById('userMessages').textContent = data.data.userMessages;
            document.getElementById('botMessages').textContent = data.data.botMessages;
            document.getElementById('uniqueUsers').textContent = data.data.uniqueUsers;
        }
    } catch (error) {
        console.error('Ошибка загрузки статистики:', error);
    }
}

/**
 * Загрузить историю сообщений
 */
async function loadHistory() {
    try {
        const response = await fetch(`${API_BASE}/history?userId=${userId}&limit=50`);
        const data = await response.json();
        
        if (data.success && data.data.length > 0) {
            // Очищаем чат
            chatMessages.innerHTML = '';
            
            // Добавляем сообщения из истории
            data.data.forEach(msg => {
                if (msg.userId === userId || msg.userId === 'bot') {
                    addMessageToUI(msg.message, msg.type);
                }
            });
            
            console.log(`📜 Загружено ${data.count} сообщений из истории`);
        } else {
            showInfo('История сообщений пуста');
        }
    } catch (error) {
        console.error('Ошибка загрузки истории:', error);
        showError('Не удалось загрузить историю');
    }
}

/**
 * Очистить историю
 */
async function clearHistory() {
    if (!confirm('Вы уверены, что хотите очистить историю чата?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE}/history?userId=${userId}`, {
            method: 'DELETE'
        });
        
        const data = await response.json();
        
        if (data.success) {
            // Очищаем UI
            chatMessages.innerHTML = `
                <div class="welcome-message">
                    <p>👋 История очищена! Начни новый разговор!</p>
                    <p class="hint">Попробуй спросить: "Привет", "Расскажи шутку", "Который час", "Помощь"</p>
                </div>
            `;
            
            // Обновляем статистику
            loadStats();
            
            showInfo('История успешно очищена');
        }
    } catch (error) {
        console.error('Ошибка очистки истории:', error);
        showError('Не удалось очистить историю');
    }
}

/**
 * Показать сообщение об ошибке
 */
function showError(message) {
    addMessageToUI(`❌ ${message}`, 'bot');
}

/**
 * Показать информационное сообщение
 */
function showInfo(message) {
    addMessageToUI(`ℹ️ ${message}`, 'bot');
}

// Фокус на поле ввода при загрузке
window.addEventListener('load', () => {
    messageInput.focus();
});

// Горячие клавиши
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K - очистить чат
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        clearHistory();
    }
    
    // Ctrl/Cmd + L - загрузить историю
    if ((e.ctrlKey || e.metaKey) && e.key === 'l') {
        e.preventDefault();
        loadHistory();
    }
});

console.log('💡 Горячие клавиши:');
console.log('   Ctrl/Cmd + K - Очистить чат');
console.log('   Ctrl/Cmd + L - Загрузить историю');
