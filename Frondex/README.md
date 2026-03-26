# Frondex Backend

Backend система для хранения проектов и их исходных кодов с возможностью редактирования.

## Возможности

- ✅ Хранение проектов с метаданными (название, описание, статус, технологии)
- ✅ Сохранение HTML, CSS и JavaScript кодов для каждого проекта
- ✅ REST API для CRUD операций
- ✅ SQLite база данных для простоты развертывания
- ✅ Поддержка изображений проектов
- ✅ Автоматическое создание базы данных с тестовыми данными
- ✅ Отдельная папка `html-projects` для хранения HTML файлов проектов
- ✅ Возможность просмотра и запуска проектов напрямую из браузера

## Установка и настройка

### 1. Установка зависимостей

```bash
npm install
```

### 2. Инициализация базы данных

```bash
npm run init-db
```

Это создаст файл `frondex.db` с таблицами и тестовыми данными.

### 3. Запуск сервера

**Режим разработки (с автоперезагрузкой):**
```bash
npm run dev
```

**Продакшн режим:**
```bash
npm start
```

Сервер будет доступен по адресу: `http://localhost:3000`

## Структура проекта

```
Frondex/
├── server.js              # Основной сервер
├── init-db.js             # Инициализация базы данных
├── package.json           # Зависимости проекта
├── images/                # Изображения проектов
├── html-projects/         # HTML файлы проектов
│   ├── calculator/        # Проект Calculator
│   │   ├── index.html
│   │   ├── style.css
│   │   └── script.js
│   ├── portfolio/         # Проект Portfolio
│   │   ├── index.html
│   │   ├── style.css
│   │   └── script.js
│   ├── projects-viewer.html # Просмотр всех проектов
│   └── README.md          # Документация проектов
└── README.md              # Этот файл
```

## Просмотр проектов

Все HTML проекты доступны в папке `html-projects/`:

- **Calculator** - современный калькулятор с красивым дизайном
- **Portfolio Website** - персональный сайт-портфолио
- **projects-viewer.html** - обзор всех проектов

Каждый проект можно запустить, открыв соответствующий `index.html` файл в браузере.

## API Endpoints

### Проекты

#### Получить все проекты
```
GET /api/projects
```

#### Получить проект по ID
```
GET /api/projects/:id
```

#### Создать новый проект
```
POST /api/projects
```

**Тело запроса:**
```json
{
  "title": "Название проекта",
  "description": "Описание проекта",
  "status": "В разработке",
  "technologies": ["HTML", "CSS", "JavaScript"],
  "image_path": "images/project.jpg",
  "codes": {
    "html": "<!DOCTYPE html>...",
    "css": "body { ... }",
    "javascript": "console.log('Hello');"
  }
}
```

#### Обновить проект
```
PUT /api/projects/:id
```

#### Удалить проект
```
DELETE /api/projects/:id
```

### Коды проектов

#### Получить коды проекта
```
GET /api/projects/:id/codes
```

#### Обновить коды проекта
```
PUT /api/projects/:id/codes
```

**Тело запроса:**
```json
{
  "html": "<!DOCTYPE html>...",
  "css": "body { ... }",
  "javascript": "console.log('Hello');"
}
```

## Структура базы данных

### Таблица `projects`
- `id` - уникальный идентификатор
- `title` - название проекта
- `description` - описание проекта
- `status` - статус проекта (В разработке, Завершен, и т.д.)
- `technologies` - JSON массив технологий
- `image_path` - путь к изображению проекта
- `created_at` - дата создания
- `updated_at` - дата последнего обновления

### Таблица `project_codes`
- `id` - уникальный идентификатор
- `project_id` - ссылка на проект
- `html_code` - HTML код
- `css_code` - CSS код
- `js_code` - JavaScript код
- `created_at` - дата создания
- `updated_at` - дата последнего обновления

## Примеры использования

### Создание нового проекта

```javascript
const response = await fetch('/api/projects', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    title: 'Мой проект',
    description: 'Описание моего проекта',
    status: 'В разработке',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    codes: {
      html: '<!DOCTYPE html><html><body><h1>Привет!</h1></body></html>',
      css: 'body { font-family: Arial; }',
      javascript: 'console.log("Проект загружен");'
    }
  })
});

const result = await response.json();
console.log('Проект создан с ID:', result.id);
```

### Получение всех проектов

```javascript
const response = await fetch('/api/projects');
const projects = await response.json();

projects.forEach(project => {
  console.log(`Проект: ${project.title}`);
  console.log(`Статус: ${project.status}`);
  console.log(`HTML код: ${project.codes.html.substring(0, 100)}...`);
});
```

### Обновление кодов проекта

```javascript
const projectId = 1;
const response = await fetch(`/api/projects/${projectId}/codes`, {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    html: '<!DOCTYPE html><html><body><h1>Обновленный заголовок</h1></body></html>',
    css: 'body { font-family: Arial; color: blue; }',
    javascript: 'console.log("Код обновлен");'
  })
});

const result = await response.json();
console.log(result.message);
```

## Технологии

- **Node.js** - среда выполнения
- **Express.js** - веб-фреймворк
- **SQLite3** - база данных
- **CORS** - поддержка кросс-доменных запросов
- **Body Parser** - парсинг тела запросов

## Лицензия

MIT
