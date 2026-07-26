@echo off
title MyPrivacy Hub Launcher
cd /d "%~dp0"

echo ============================================
echo   MyPrivacy Hub - PDPA Hackathon 2026
echo ============================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [!] Node.js not found on this computer.
  echo     Opening the download page - please install the LTS version,
  echo     then run this file again.
  echo.
  start "" https://nodejs.org/en/download
  pause
  exit /b
)

echo [1/3] Installing backend packages (first time only)...
cd /d "%~dp0backend"
call npm install
start "MyPrivacy Backend" cmd /k npm run dev

echo [2/3] Installing frontend packages (first time only)...
cd /d "%~dp0frontend"
call npm install
start "MyPrivacy Frontend" cmd /k npm run dev

echo [3/3] Starting up... opening your browser shortly.
timeout /t 10 /nobreak
start "" http://localhost:5173

echo.
echo Done! The app should open at http://localhost:5173
echo Keep the two black windows open while you use it.
echo Close them to stop the app.
pause
