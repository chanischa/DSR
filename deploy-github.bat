@echo off
title Deploy MyPrivacy Hub (commit + push)
cd /d "%~dp0"

echo ============================================
echo   Committing and pushing changes to GitHub
echo   https://github.com/chanischa/DSR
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

"%GIT%" add -A
"%GIT%" commit -m "Deploy: GitHub Pages (client-side app + Actions workflow)"
"%GIT%" push

echo.
echo ============================================
echo   Pushed. GitHub Actions will now build and
echo   deploy the site automatically.
echo   Watch progress:  https://github.com/chanischa/DSR/actions
echo   Live site (after ~1-2 min):
echo   https://chanischa.github.io/DSR/
echo ============================================
pause
