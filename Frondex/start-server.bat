@echo off
echo Запуск Frondex Backend...
echo.

REM Проверяем, установлен ли Node.js
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ОШИБКА: Node.js не установлен!
    echo Пожалуйста, установите Node.js с https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo Node.js найден!
echo.

REM Проверяем, существует ли база данных
if not exist "frondex.db" (
    echo База данных не найдена. Создаем...
    node init-db.js
    if %errorlevel% neq 0 (
        echo ОШИБКА: Не удалось создать базу данных!
        pause
        exit /b 1
    )
    echo База данных создана успешно!
    echo.
)

REM Устанавливаем зависимости (если node_modules не существует)
if not exist "node_modules" (
    echo Устанавливаем зависимости...
    npm install
    if %errorlevel% neq 0 (
        echo ОШИБКА: Не удалось установить зависимости!
        pause
        exit /b 1
    )
    echo Зависимости установлены!
    echo.
)

echo Запускаем сервер...
echo Сервер будет доступен по адресу: http://localhost:3000
echo Для остановки сервера нажмите Ctrl+C
echo.

node server.js

pause
