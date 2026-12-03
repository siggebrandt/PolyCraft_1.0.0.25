@echo off
cd /d "%~dp0"

echo ===========================================
echo    Starting Polycraft...
echo ===========================================

where node >nul 2>&1
if %errorlevel% neq 0 (
    echo Could not find Node.js. Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

node server.js
pause
