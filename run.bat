@echo off
cd /d "%~dp0backend"
call npm install
start "MyPrivacy Backend" /min cmd /c "npm run dev"
cd /d "%~dp0frontend"
call npm install
start "MyPrivacy Frontend" /min cmd /c "npm run dev"
timeout /t 12 /nobreak
start "" http://localhost:5173
