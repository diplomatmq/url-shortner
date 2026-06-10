@echo off
echo ========================================
echo    URL Shortener - Starting...
echo ========================================
echo.

REM Проверка Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js не установлен. Установите Node.js 18+
    pause
    exit /b 1
)

REM Проверка Docker
where docker >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Docker не установлен. Установите Docker Desktop
    pause
    exit /b 1
)

echo [OK] Node.js и Docker найдены
echo.

REM Установка зависимостей
if not exist "node_modules" (
    echo [STEP 1/4] Установка зависимостей...
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo [ERROR] Ошибка установки зависимостей
        pause
        exit /b 1
    )
    echo.
)

REM Запуск PostgreSQL
echo [STEP 2/4] Запуск PostgreSQL в Docker...
docker compose up -d
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Не удалось запустить PostgreSQL
    pause
    exit /b 1
)
timeout /t 5 >nul
echo.

REM Настройка БД
echo [STEP 3/4] Настройка базы данных...
cd server
if not exist "node_modules" (
    call npm install
)
call npm run prisma:generate >nul 2>&1
call npm run prisma:migrate >nul 2>&1
cd ..
echo.

echo [STEP 4/4] Запуск серверов...
echo.
echo ========================================
echo   ГОТОВО! Приложение запущено
echo ========================================
echo.
echo   Frontend:  http://localhost:5173
echo   Backend:   http://localhost:3000
echo.
echo Нажмите Ctrl+C для остановки
echo ========================================
echo.

start "Backend Server" cmd /k "cd server && npm run dev"
timeout /t 2 >nul
start "Frontend Server" cmd /k "cd client && npm run dev"
timeout /t 3 >nul

echo.
echo Открываем браузер...
timeout /t 5 >nul
start http://localhost:5173

pause
