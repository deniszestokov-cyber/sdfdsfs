@echo off
echo ========================================
echo   PLAZMA Super App - Запуск
echo ========================================
echo.

echo Проверка Node.js...
node --version
if errorlevel 1 (
    echo ОШИБКА: Node.js не установлен!
    echo Скачайте с https://nodejs.org/
    pause
    exit /b 1
)

echo.
echo Проверка npm...
npm --version
if errorlevel 1 (
    echo ОШИБКА: npm не установлен!
    pause
    exit /b 1
)

echo.
echo Проверка зависимостей...
if not exist "node_modules" (
    echo Установка зависимостей...
    call npm install
    if errorlevel 1 (
        echo ОШИБКА при установке зависимостей!
        pause
        exit /b 1
    )
) else (
    echo Зависимости уже установлены
)

echo.
echo ========================================
echo   Запуск PLAZMA...
echo ========================================
echo.
echo Приложение будет доступно по адресу:
echo http://localhost:5173
echo.
echo Для остановки нажмите Ctrl+C
echo.

call npm run dev

pause
