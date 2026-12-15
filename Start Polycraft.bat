@echo off
cd /d "%~dp0"

echo ===========================================
echo    Starting Polycraft...
echo ===========================================

where node >nul 2>&1
if not errorlevel 1 goto run_node

where py >nul 2>&1
if not errorlevel 1 goto run_python

echo Could not find Node.js or Python 3.
echo Install Node.js from https://nodejs.org/ or install Python 3.
pause
exit /b 1

:run_node
echo Using Node.js...
node server.js
goto end

:run_python
echo Using Python 3...
py -3 server.py

:end
pause
