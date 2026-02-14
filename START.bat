@echo off
echo Starting Queue Management System...

:: Check for Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo Node.js not found! Please install Node.js v20+ to run this app.
    pause
    exit /b
)

:: Start Backend
echo Starting Backend Server...
start "Queue Backend" cmd /k "cd backend && npm start"

:: Start Frontend
echo Starting Frontend Client...
start "Queue Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ===================================================
echo App is starting!
echo Frontend: http://localhost:5173
echo Backend API: http://localhost:5000
echo ===================================================
echo.
echo NOTE: Ensure MongoDB is running locally on port 27017
echo If not, download and install MongoDB Community Server.
echo.
pause
