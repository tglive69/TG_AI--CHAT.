#!/bin/bash

# Cyber Term v2.0 - Quick Start Script for macOS/Linux
# This script starts the backend server and opens the browser

clear

echo ""
echo "╔════════════════════════════════════════════╗"
echo "║  Cyber Term v2.0 - Quick Start             ║"
echo "║  Ollama Integration                        ║"
echo "╚════════════════════════════════════════════╝"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "✗ ERROR: Node.js is not installed"
    echo ""
    echo "Download Node.js from: https://nodejs.org/"
    echo "Or install with homebrew: brew install node"
    echo ""
    read -p "Press Enter to exit..."
    exit 1
fi

echo "✓ Node.js detected"
node --version

# Check if npm dependencies are installed
if [ ! -d "node_modules" ]; then
    echo ""
    echo "⚙ Installing dependencies... (this may take a moment)"
    npm install
    if [ $? -ne 0 ]; then
        echo "✗ Failed to install dependencies"
        read -p "Press Enter to exit..."
        exit 1
    fi
    echo "✓ Dependencies installed"
fi

# Check if Ollama is accessible
echo ""
echo "Checking Ollama connection..."
if curl -s http://127.0.0.1:11434/api/tags > /dev/null 2>&1; then
    echo "✓ Ollama is running"
else
    echo "⚠ WARNING: Ollama is not responding"
    echo "Make sure Ollama is running before starting Cyber Term"
    echo ""
    echo "To start Ollama, run: ollama serve"
    echo ""
    read -p "Continue anyway? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# Start the backend server
echo ""
echo "╔════════════════════════════════════════════╗"
echo "║  Starting Backend Server...                ║"
echo "║  http://127.0.0.1:3000                     ║"
echo "╚════════════════════════════════════════════╝"
echo ""

# Start Node.js server in the background
node server.js &
SERVER_PID=$!

# Wait for server to start
sleep 2

# Check if server started successfully
if ! ps -p $SERVER_PID > /dev/null; then
    echo "✗ Failed to start backend server"
    exit 1
fi

# Open browser
echo "Opening browser..."
if command -v open &> /dev/null; then
    # macOS
    open http://127.0.0.1:3000/index.html
elif command -v xdg-open &> /dev/null; then
    # Linux
    xdg-open http://127.0.0.1:3000/index.html
fi

echo ""
echo "✓ Cyber Term is ready!"
echo "http://127.0.0.1:3000/index.html"
echo ""
echo "Backend running in background (PID: $SERVER_PID)"
echo "To stop the server, run: kill $SERVER_PID"
echo ""
echo "Keeping server running... (Press Ctrl+C to stop)"
echo ""

# Keep the script running while server is active
wait $SERVER_PID
