#!/bin/bash

echo "========================================"
echo "  PLAZMA Super App - Запуск"
echo "========================================"
echo ""

echo "Проверка Node.js..."
if ! command -v node &> /dev/null; then
    echo "ОШИБКА: Node.js не установлен!"
    echo "Установите с https://nodejs.org/"
    exit 1
fi
node --version

echo ""
echo "Проверка npm..."
if ! command -v npm &> /dev/null; then
    echo "ОШИБКА: npm не установлен!"
    exit 1
fi
npm --version

echo ""
echo "Проверка зависимостей..."
if [ ! -d "node_modules" ]; then
    echo "Установка зависимостей..."
    npm install
    if [ $? -ne 0 ]; then
        echo "ОШИБКА при установке зависимостей!"
        exit 1
    fi
else
    echo "Зависимости уже установлены"
fi

echo ""
echo "========================================"
echo "  Запуск PLAZMA..."
echo "========================================"
echo ""
echo "Приложение будет доступно по адресу:"
echo "http://localhost:5173"
echo ""
echo "Для остановки нажмите Ctrl+C"
echo ""

npm run dev
