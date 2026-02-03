# Cyber Term v2.0 - Ollama Setup Guide

## Prerequisites

1. **Ollama** must be installed and running
   - Download from: https://ollama.ai
   - Verify it's running: `ollama --version`

2. **Node.js** (v18 or higher)
   - Download from: https://nodejs.org

## Installation

1. Open terminal in this folder (`c:\Users\sk047\OneDrive\Desktop\test`)

2. Install dependencies:
   ```bash
   npm install
   ```

3. Pull the required Ollama models (choose based on your needs):
   ```bash
   ollama pull llama3:8b        # Auto & All-rounder mode
   ollama pull phi3:mini        # Fast mode
   ollama pull gemma:7b         # Clean mode
   ollama pull qwen2.5:14b      # Heavy mode
   ```

## Running

1. Start the backend server:
   ```bash
   npm start
   ```

2. Open your browser and navigate to:
   ```
   http://127.0.0.1:3000/index.html
   ```

3. Select your performance mode and start chatting!

## Performance Modes & Models

| Mode | Model | Size | Best For |
|------|-------|------|----------|
| Auto | llama3:8b | ~4.7GB | Balanced performance |
| Fast | phi3:mini | ~2.3GB | Quick responses |
| Clean | gemma:7b | ~5GB | Clear, concise answers |
| Heavy | qwen2.5:14b | ~9GB | Complex reasoning |
| All-rounder | llama3:8b | ~4.7GB | General purpose |

## Troubleshooting

**"Ollama server is not running"**
- Start Ollama: `ollama serve`
- Or restart the Ollama app

**"Model not found"**
- Pull the model: `ollama pull <model-name>`

**"Connection refused"**
- Ensure backend is running: `npm start`
- Check if port 3000 is available

**"Backend not responding"**
- Restart the server
- Check console for errors

## Architecture

```
Browser (Frontend)
    ↓ fetch()
Backend Server (Node.js) :3000
    ↓ POST /api/chat
Ollama Server :11434
```

All features preserved:
- Voice input/output
- File/image upload
- Virtual keyboard
- Copy images
- Drag-and-drop images
