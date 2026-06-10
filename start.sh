#!/bin/bash

echo "🔗 URL Shortener - Starting..."
echo ""

if ! command -v node &> /dev/null; then
    echo "❌ Node.js не установлен. Установите Node.js 18+ и попробуйте снова."
    exit 1
fi

if ! command -v docker &> /dev/null; then
    echo "❌ Docker не установлен. Установите Docker и попробуйте снова."
    exit 1
fi

echo "✅ Node.js и Docker найдены"
echo ""

if [ ! -d "node_modules" ]; then
    echo "📦 Установка зависимостей..."
    npm install
    echo ""
fi

echo "🐘 Запуск PostgreSQL в Docker..."
npm run docker:up
sleep 3
echo ""

if [ ! -d "server/node_modules" ]; then
    echo "🗄️  Настройка базы данных..."
    cd server
    npm run prisma:generate
    npm run prisma:migrate
    cd ..
    echo ""
fi

echo "🚀 Запуск приложения..."
echo ""
echo "Frontend: http://localhost:5173"
echo "Backend:  http://localhost:3000"
echo ""

npm run dev
