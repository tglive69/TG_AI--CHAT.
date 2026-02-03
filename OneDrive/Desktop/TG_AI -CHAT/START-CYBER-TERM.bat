@echo off
REM Cyber Term v2.0 - Quick Start Script for Windows
REM This script starts the backend server and opens the browser

cls
echo.
echo ╔════════════════════════════════════════════╗
echo ║  Cyber Term v2.0 - Quick Start             ║
echo ║  Ollama Integration                        ║
echo ╚════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ✗ ERROR: Node.js is not installed or not in PATH
    echo.
    echo Download Node.js from: https://nodejs.org/
    echo Then try again.
    pause
    exit /b 1
)

echo ✓ Node.js detected
node --version

REM Check if npm dependencies are installed
if not exist "node_modules" (
    echo.
    echo ⚙ Installing dependencies... (this may take a moment)
    call npm install
    if errorlevel 1 (
        echo ✗ Failed to install dependencies
        pause
        exit /b 1
    )
    echo ✓ Dependencies installed
)

REM Check if Ollama is accessible
echo.
echo Checking Ollama connection...
powershell -Command "$response = try { (Invoke-WebRequest -Uri 'http://127.0.0.1:11434/api/tags' -TimeoutSec 3 -ErrorAction Stop).StatusCode } catch { 0 }; if ($response -eq 200) { Write-Host '✓ Ollama is running'; exit 0 } else { Write-Host '✗ Ollama is not responding'; exit 1 }"

if errorlevel 1 (
    echo.
    echo ⚠ WARNING: Ollama doesn't appear to be running
    echo Start Ollama before using Cyber Term
    echo.
    echo If Ollama is installed, it should run automatically on Windows
    echo To manually start: Search for "Ollama" in Start Menu
    echo.
    pause
)

REM Start the backend server
echo.
echo ╔════════════════════════════════════════════╗
echo ║  Starting Backend Server...                ║
echo ║  http://127.0.0.1:3000                     ║
echo ╚════════════════════════════════════════════╝
echo.

REM Start Node.js server in a new window
start "Cyber Term Backend" node server.js

REM Wait for server to start
echo Waiting for server to start...
timeout /t 3 /nobreak

REM Open browser
echo Opening browser...
start http://127.0.0.1:3000/index.html

echo.
echo ✓ Cyber Term is ready!
echo The backend runs in the window titled "Cyber Term Backend"
echo To stop the server, close that window or press Ctrl+C in it
echo.
pause
