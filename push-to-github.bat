@echo off
title Push MyPrivacy Hub to GitHub
cd /d "%~dp0"

echo ============================================
echo   Pushing MyPrivacy Hub to GitHub
echo   Target: https://github.com/chanischa/DSR
echo ============================================
echo.

rem --- locate git.exe (PATH first, then common install locations) ---
set "GIT=git"
where git >nul 2>nul
if not errorlevel 1 goto haveGit

for %%P in (
  "C:\Program Files\Git\cmd\git.exe"
  "C:\Program Files\Git\bin\git.exe"
  "C:\Program Files (x86)\Git\cmd\git.exe"
  "%LocalAppData%\Programs\Git\cmd\git.exe"
) do (
  if exist "%%~P" set "GIT=%%~P" & goto haveGit
)

echo [!] Could not find git.exe. Opening the download page...
start "" https://git-scm.com/download/win
pause
exit /b

:haveGit
echo Using git: %GIT%
echo.

if exist ".git" rmdir /s /q ".git"
if exist ".gittest" del /q ".gittest"

"%GIT%" init
"%GIT%" config user.name "chanischa"
"%GIT%" config user.email "chanischa@gmail.com"
"%GIT%" config core.autocrlf true
"%GIT%" add .
"%GIT%" commit -m "Initial commit: MyPrivacy Hub - PDPA Hackathon 2026 Track 2 (centralized DSR platform)"
"%GIT%" branch -M main
"%GIT%" remote add origin https://github.com/chanischa/DSR.git
"%GIT%" push -u origin main

echo.
echo ============================================
echo   If a GitHub sign-in window appeared, complete it,
echo   then this will finish pushing.
echo   Your code should appear at:
echo   https://github.com/chanischa/DSR
echo ============================================
pause
