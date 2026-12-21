const express = require('express');
const app = express();
const port = 3000;

// Консольное логирование всех входящих запросов (метод + URL + время)
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// 1. Текстовый эндпоинт (корневой маршрут)
app.get('/', (req, res) => {
    res.send('API Gateway');
});

// 2. JSON-эндпоинт 1 — сущность "Заказы"
app.get('/api/orders', (req, res) => {
    res.json([
        { id: 1, client_id: 1, product: 'Ноутбук', amount: 75000, status: 'paid' },
        { id: 2, client_id: 2, product: 'Микрофон', amount: 45000, status: 'pending' },
        { id: 3, client_id: 1, product: 'Наушники', amount: 8000, status: 'shipped' },
        { id: 4, client_id: 3, product: 'Мышка', amount: 25000, status: 'paid' },
        { id: 5, client_id: 2, product: 'Клавиатура', amount: 5000, status: 'cancelled' }
    ]);
});

// 3. JSON-эндпоинт 2 — сущность "Клиенты"
app.get('/api/clients', (req, res) => {
    res.json([
        { id: 1, name: 'Иван' },
        { id: 2, name: 'Петр' },
        { id: 3, name: 'Анна' }
    ]);
});

// 4. JSON-эндпоинт с параметром в пути — заказ по ID
app.get('/api/orders/:id', (req, res) => {
    res.json({
        requestedId: req.params.id,
        status: 'success'
    });
});

// 5. Обработка 404 (кастомная)
app.use((req, res) => {
    res.status(404).json({ error: 'Not Found' });
});

// Запуск сервера
app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
});