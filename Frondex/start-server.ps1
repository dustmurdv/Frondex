Write-Host "Запуск Frondex Backend..." -ForegroundColor Green
Write-Host ""

# Проверяем, установлен ли Node.js
try {
    $nodeVersion = node --version
    Write-Host "Node.js найден! Версия: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "ОШИБКА: Node.js не установлен!" -ForegroundColor Red
    Write-Host "Пожалуйста, установите Node.js с https://nodejs.org/" -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Нажмите Enter для выхода"
    exit 1
}

Write-Host ""

# Проверяем, существует ли база данных
if (-not (Test-Path "frondex.db")) {
    Write-Host "База данных не найдена. Создаем..." -ForegroundColor Yellow
    try {
        node init-db.js
        Write-Host "База данных создана успешно!" -ForegroundColor Green
    } catch {
        Write-Host "ОШИБКА: Не удалось создать базу данных!" -ForegroundColor Red
        Read-Host "Нажмите Enter для выхода"
        exit 1
    }
    Write-Host ""
}

# Устанавливаем зависимости (если node_modules не существует)
if (-not (Test-Path "node_modules")) {
    Write-Host "Устанавливаем зависимости..." -ForegroundColor Yellow
    try {
        npm install
        Write-Host "Зависимости установлены!" -ForegroundColor Green
    } catch {
        Write-Host "ОШИБКА: Не удалось установить зависимости!" -ForegroundColor Red
        Read-Host "Нажмите Enter для выхода"
        exit 1
    }
    Write-Host ""
}

Write-Host "Запускаем сервер..." -ForegroundColor Green
Write-Host "Сервер будет доступен по адресу: http://localhost:3000" -ForegroundColor Cyan
Write-Host "Для остановки сервера нажмите Ctrl+C" -ForegroundColor Yellow
Write-Host ""

try {
    node server.js
} catch {
    Write-Host "Ошибка запуска сервера: $_" -ForegroundColor Red
}

Read-Host "Нажмите Enter для выхода"
