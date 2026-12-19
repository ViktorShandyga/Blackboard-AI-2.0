@echo off
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed or is not in PATH.
  pause
  exit /b 1
)

start "" cmd /k "cd /d ""%~dp0"" && npm.cmd run dev -- --host 127.0.0.1"

echo Waiting for Blackboard AI server...
timeout /t 4 /nobreak >nul

:check
curl.exe --silent --fail http://127.0.0.1:5173 >nul 2>nul
if errorlevel 1 (
 timeout /t 1 /nobreak >nul
 goto check
)

start "" http://127.0.0.1:5173
