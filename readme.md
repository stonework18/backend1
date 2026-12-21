# Лабораторная работа №1

## Настройка среды разработки и первый HTTP-сервер

1) **Студент:** Горбунов Артём
2) **Группа:** ПИЖ-б-о-25-1
3) **Вариант:** 6
4) **Технология:** Node.js + Express
5) **Уровень:** Повышенный

---

## Цель работы
Освоить установку инструментов для бэкенд-разработки, создать и запустить минимальный веб-сервер, обрабатывающий GET-запросы, понять концепцию эндпоинтов, научиться настраивать автоматический перезапуск сервера.

---

## Теоретическое обоснование
**Бэкенд-разработка** — это создание серверной части веб-приложения, которая отвечает за обработку запросов от клиентов, взаимодействие с базами данных, выполнение бизнес-логики и формирование ответов. Бэкенд работает на сервере и не виден пользователю напрямую. Взаимодействие строится по клиент-серверной модели: клиент (браузер, мобильное приложение) отправляет HTTP-запрос, а сервер принимает его, обрабатывает и возвращает HTTP-ответ.

**Эндпоинт** — это конкретный адрес (URL) вместе с методом HTTP, по которому клиент обращается к серверу для получения ресурса. Например: GET /api/users. Маршрут — механизм сопоставления пути запроса с кодом обработчика на стороне сервера. HTTP — основной протокол передачи данных в интернете. Метод GET используется исключительно для запроса данных и не должен изменять состояние сервера (свойство идемпотентности).

**JSON (JavaScript Object Notation)** — текстовый формат обмена данными, ставший стандартом де-факто для REST API. Express — минималистичный веб-фреймворк для Node.js, упрощающий обработку HTTP-запросов, маршрутизацию, работу с middleware и формирование ответов. Nodemon — утилита, автоматически перезапускающая сервер при изменениях кода (Hot Reload).

---

## Выполнение практического примера

### Создание проекта

В терминале VS Code выполнены команды:

```bash
mkdir lab1-backend
cd lab1-backend
npm init -y
npm install express
npm install --save-dev nodemon
```

### Настройка `package.json`

```json
{
  "name": "lab1-backend",
  "version": "1.0.0",
  "description": "",
  "main": "app.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "dev": "nodemon app.js",
    "start": "node app.js"
  },
  "author": "",
  "license": "ISC",
  "dependencies": {
  "express": "^4.21.2"
  },
  "devDependencies": {
    "nodemon": "^3.1.14"
  }
}
```


---

## Выполнение индивидуального задания

**Вариант 6. Повышенный уровень.**

**Требования:**
- 5 эндпоинтов: 1 текстовый, 2 простых JSON, 1 JSON с параметром в пути, 1 обработчик 404
- Автоматический перезапуск
- Консольное логирование всех входящих запросов

**Сущности варианта:**
- Коллекция 1: `/api/orders`
- Коллекция 2: `/api/clients`
- Эндпоинт с параметром: `/api/orders/:id`

### Код сервера - `app.js`

```javascript
const express = require('express');
const app = express();
const port = 3000;

// Консольное логирование всех входящих запросов
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Текстовый эндпоинт
app.get('/', (req, res) => {
    res.send('API Gateway');
});

// JSON-эндпоинт 1 — сущность "Заказы"
app.get('/api/orders', (req, res) => {
    res.json([
        { id: 1, client_id: 1, product: 'Ноутбук', amount: 75000, status: 'paid' },
        { id: 2, client_id: 2, product: 'Смартфон', amount: 45000, status: 'pending' },
        { id: 3, client_id: 1, product: 'Наушники', amount: 8000, status: 'shipped' },
        { id: 4, client_id: 3, product: 'Монитор', amount: 25000, status: 'paid' },
        { id: 5, client_id: 2, product: 'Клавиатура', amount: 5000, status: 'cancelled' }
    ]);
});

// JSON-эндпоинт 2 — сущность "Клиенты"
app.get('/api/clients', (req, res) => {
    res.json([
        { id: 1, name: 'Иван', email: 'ivan@example.com', phone: '+7-900-111-22-33' },
        { id: 2, name: 'Петр', email: 'petr@example.com', phone: '+7-900-222-33-44' },
        { id: 3, name: 'Анна', email: 'anna@example.com', phone: '+7-900-333-44-55' }
    ]);
});

// JSON-эндпоинт с параметром в пути — заказ по ID
app.get('/api/orders/:id', (req, res) => {
    res.json({
        requestedId: req.params.id,
        status: 'success'
    });
});

// Обработка 404
app.use((req, res) => {
    res.status(404).json({ error: 'Not Found' });
});

// Запуск сервера
app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
});
```

### Запуск сервера

```bash
npm run dev
```

**Скриншот:** `screenshots/npmRunDev.png`

### Проверка эндпоинтов

#### 1. Корневой маршрут — `http://localhost:3000`

Ответ: `API Gateway`

**Скриншот:** `screenshots/api.png`

#### 2. Заказы — `http://localhost:3000/api/orders`

```json
[
  { "id": 1, "client_id": 1, "product": "Ноутбук", "amount": 75000, "status": "paid" },
  { "id": 2, "client_id": 2, "product": "Смартфон", "amount": 45000, "status": "pending" },
  { "id": 3, "client_id": 1, "product": "Наушники", "amount": 8000, "status": "shipped" },
  { "id": 4, "client_id": 3, "product": "Монитор", "amount": 25000, "status": "paid" },
  { "id": 5, "client_id": 2, "product": "Клавиатура", "amount": 5000, "status": "cancelled" }
]
```

**Скриншот:** `screenshots/order.png`

#### 3. Клиенты — `http://localhost:3000/api/clients`

```json
[
  { "id": 1, "name": "Иван" },
  { "id": 2, "name": "Петр" },
  { "id": 3, "name": "Анна" }
]
```

**Скриншот:** `screenshots/clients.png`

#### 4. Заказ по ID — `http://localhost:3000/api/orders/5`

```json
{
  "requestedId": "5",
  "status": "success"
}
```

**Скриншот:** `screenshots/status.png`

#### 5. Обработка 404 — `http://localhost:3000/anything-else`

```json
{
  "error": "Not Found"
}
```

**Скриншот:** `screenshots/anythong.png`

### Консольное логирование запросов
При каждом запросе в терминале появляется строка с временем, методом и URL:

```
[2026-09-28T10:15:32.123Z] GET /
[2026-09-28T10:15:40.456Z] GET /api/orders
[2026-09-28T10:15:45.789Z] GET /api/clients
[2026-09-28T10:15:50.012Z] GET /api/orders/5
[2026-09-28T10:15:55.345Z] GET /anything-else
```

**Скриншот:** `screenshots/consoleLog.png`

### Проверка автоматического перезапуска
При изменении файла `app.js` nodemon автоматически перезапускает сервер:

```
[nodemon] restarting due to changes...
[nodemon] starting `node app.js`
Сервер запущен на http://localhost:3000
```

**Скриншот:** `screenshots/autoReturn.png`

### Итоговая структура проекта

```
labl-backend/
|� node_modules/
|� app.js
|� package.json
|� package-lock.json
|� screenshots/
|   |� anything.png
|   |� api.png
|   |� autoReturn.png
|   |� clients.png
|   |� consoleLog.png
|   |� npmRunDev.png
|   |� order.png
|   |� status.png
|   |� lab1.md
```

---

## Контрольные вопросы

**1. Что такое клиент-серверная архитектура?**

Клиент-серверная архитектура — это модель взаимодействия в сети, при которой клиент (браузер, мобильное приложение) отправляет запросы, а сервер принимает их, обрабатывает и возвращает ответы. В веб-разработке клиент отправляет HTTP-запрос, сервер выполняет бизнес-логику, взаимодействует с базой данных и формирует HTTP-ответ. Клиент и сервер — независимые компоненты, которые общаются по сети.

**2. Какой протокол используется для общения клиента и сервера в вебе?**

HTTP (HyperText Transfer Protocol) — основной протокол передачи данных в интернете. Он работает по модели «запрос-ответ»: клиент отправляет HTTP-запрос, сервер возвращает HTTP-ответ. В данной работе используется метод GET.

**3. Что такое эндпоинт (endpoint)?**

Эндпоинт — это конкретный адрес (URL) вместе с методом HTTP, по которому клиент обращается к серверу для получения ресурса. Например, `GET /api/orders` — это эндпоинт для получения списка заказов. Каждый эндпоинт соответствует определённому маршруту в коде сервера.

**4. Какую структуру имеет HTTP-запрос и HTTP-ответ? Что такое код состояния (status code)?**

HTTP-запрос состоит из: строки запроса (метод + путь + версия протокола), заголовков (headers) и, опционально, тела запроса (body). HTTP-ответ состоит из: строки состояния (версия + код + текст), заголовков и тела ответа. Код состояния — трёхзначное число, показывающее результат обработки запроса:

- `200 OK` — успешно
- `404 Not Found` — ресурс не найден
- `500 Internal Server Error` — внутренняя ошибка сервера

**5. Что такое JSON? Почему он популярен в веб-разработке?**

JSON (JavaScript Object Notation) — текстовый формат обмена данными, основанный на синтаксисе JavaScript. Он популярен, потому что:
- Легко читается человеком и парсится машиной
- Компактный и простой синтаксис
- Нативно поддерживается в JavaScript
- Стал стандартом де-факто для REST API

**6. Как запустить сервер на Node.js или Flask?**

**Node.js + Express:**
```bash
npm run dev      # с node group membership for group: %ls domain: %ls    Failed to get group '%ls' from active directory.                Failed to check if user %ls is a member of group '%ls' using active directory.  W i n N T : / /         failed to allocate AdsPath string       % s / % s   /   failed to concat objectname: %ls        L o c a l h o s t /     failed to concat LocalHost/     failed to concat object name: %ls       D:\a\wix\wix\src\libs\dutil\WixToolset.DUtil\dirutil.cpp        cannot find parent path failed to create path: %ls      Failed to get attributes for path: %ls  Failed to remove read-only attribute from path: %ls     Failed to get temp directory.   Failed to concat wild cards to string: %ls      failed to get first file in directory: %ls      Failed to ensure file name was null terminated. Failed to concat filename '%ls' to directory: %ls       Failed to ensure path is backslash terminated: %ls      Failed to delete subdirectory; continuing: %ls  D E L   Failed to get temp file to move to.     Failed while looping through files in directory: %ls    Failed to remove directory: %ls Directory delete cannot delete file: %ls        Failed to allocate space for current directory. Failed to reallocate space for current directory.       GetCurrentDirectoryW results never converged.   D:\a\wix\wix\src\libs\dutil\WixToolset.DUtil\shelutil.cpp       �     �      F,�Ƥ�;��� �O�abFailed to allocate target path BSTR.    Failed to get desktop shell view.       Failed to get shell dispatch from view. Failed to launch unelevate executable: %ls       i˅�M�� �����     �      FFailed to get shell view.       Failed to get desktop window.   Failed to get active shell view.        Failed to query for the desktop shell view.     Failed to get desktop folder.         �      F����M�� ����Failed to get the automation interface for shell.       Failed to get shell folder view dual.   Failed to application object.   Failed to get IShellDispatch2.  D:\a\wix\wix\src\libs\dutil\WixToolset.DUtil\xmlutil.cpp        M s x m l 2 . D O M D o c u m e n t     M S X M L . D O M D o c u m e n t       failed to get CLSID for XML DOM kernel32.dll    Wow64EnableWow64FsRedirection   failed to create XML DOM Document       failed XmlCreateElement failed appendChild      Failed to query IXMLDOMParseError.errorCode.    Failed to query IXMLDOMParseError.filepos.      Failed to query IXMLDOMParseError.line. Failed to query IXMLDOMParseError.linepos.      Failed to query IXMLDOMParseError.reason.       Failed to query IXMLDOMParseError.srcText .     string must be non-null failed XmlCreateDocument        failed put_preserveWhiteSpace   failed put_validateOnParse      failed put_resolveExternals     failed to allocate bstr for Load in XmlLoadDocumentEx   failed loadXML  failed to allocate bstr for Path in XmlLoadDocumentFromFileEx   failed to load XML from: %ls    failed to allocate bstr for AttributeName in XmlSetAttribute    failed get_attributes in XmlSetAttribute(%ls)   failed get_ownerDocument in XmlSetAttribute     failed createAttribute in XmlSetAttribute(%ls)  failed SysAllocString in XmlSetAttribute        failed put_nodeValue in XmlSetAttribute(%ls)    failed setNamedItem in XmlSetAttribute(%ls)     pixnParent parameter was null in XmlSelectSingleNode    ppixnChild parameter was null in XmlSelectSingleNode    failed to allocate bstr for XPath expression in XmlSelectSingleNode     failed to get child nodes       failed to get node type failed SysAllocString in XmlSetText     failed IXMLDOMNode::put_nodeValue       failed createTextNode in XmlSetText(%ls)        failed appendChild in XmlSetText(%ls)   failed get_ownerDocument        failed createElement    failed to allocate bstr for attribute in XmlRemoveAttribute     failed get_attributes in RemoveXmlAttribute(%ls)        failed removeNamedItem in RemoveXmlAttribute(%ls)       pixnParent parameter was null in XmlSelectNodes ppixnChild parameter was null in XmlSelectNodes failed to allocate bstr for XPath expression in XmlSelectNodes  failed XmlSelectNodes   failed childNodes       failed removeChild      failed to create BSTR   failed save in WriteDocument    D:\a\wix\wix\src\libs\dutil\WixToolset.DUtil\envutil.cpp        Failed to allocate space for expanded path.     Failed to re-allocate more space for expanded path.     Failed to allocate buffer for expanded string.   kc'A���`��uS���   0��           �����������������w�   �X�   @Y�   Unknown exception        x�   `Y�    _�           ���          ���          ���          ���   	       ���   
       ���   
       ��          ��   	       $��          0��   	       @��   	       P��   	       `��          h��   
       x��          ���   	       ���           ���          ���          ���          ���          ���          ���