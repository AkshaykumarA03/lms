@echo off
echo ========================================
echo   EduHub LMS - Quick Start
echo ========================================
echo.

echo [1/4] Checking MongoDB...
tasklist /FI "IMAGENAME eq mongod.exe" 2>NUL | find /I /N "mongod.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo MongoDB is already running
) else (
    echo Starting MongoDB...
    start "MongoDB" mongod
    timeout /t 3 /nobreak >nul
)

echo.
echo [2/4] Starting Backend Server...
cd backend
start "Backend Server" cmd /k "npm start"
timeout /t 2 /nobreak >nul

echo.
echo [3/4] Starting Frontend Server...
cd ..\frontend
start "Frontend Server" cmd /k "python -m http.server 8000"
timeout /t 2 /nobreak >nul

echo.
echo [4/4] Opening Browser...
timeout /t 3 /nobreak >nul
start http://localhost:8000

echo.
echo ========================================
echo   All services started successfully!
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:8000
echo.
echo Press any key to stop all services...
pause >nul

echo.
echo Stopping services...
taskkill /FI "WindowTitle eq Backend Server*" /T /F >nul 2>&1
taskkill /FI "WindowTitle eq Frontend Server*" /T /F >nul 2>&1

echo.
echo All services stopped.
pause
