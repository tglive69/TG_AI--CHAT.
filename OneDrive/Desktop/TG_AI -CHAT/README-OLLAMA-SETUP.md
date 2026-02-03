# Cyber Term v2.0 - Ollama Integration Guide

## Overview

This guide explains how to set up and run the Cyber Term v2.0 web interface connected to a local Ollama server. The architecture uses a Node.js backend bridge that communicates with Ollama, while the frontend sends messages through the backend.

---

## Prerequisites

1. **Node.js & npm** - [Download](https://nodejs.org/) (v14 or higher)
2. **Ollama** - [Download](https://ollama.ai/) (or visit https://github.com/ollama/ollama)
3. **Modern Web Browser** - Chrome, Firefox, Edge, or Safari

---

## Installation & Setup

### Step 1: Install Ollama

**Windows:**
- Download the Ollama installer from https://ollama.ai
- Run the installer and follow the prompts
- Ollama will run as a background service on `http://127.0.0.1:11434`

**macOS:**
```bash
brew install ollama
```

**Linux:**
```bash
curl https://ollama.ai/install.sh | sh
```

### Step 2: Pull Required Models

Before using Cyber Term, pull at least one Ollama model. The application supports these models mapped to performance modes:

| Mode | Model | Command |
|------|-------|---------|
| **Auto** | llama3:8b | `ollama pull llama3:8b` |
| **Fast** | phi3:mini | `ollama pull phi3:mini` |
| **Clean** | gemma:7b | `ollama pull gemma:7b` |
| **Heavy** | qwen2.5:14b | `ollama pull qwen2.5:14b` |
| **All-rounder** | llama3:8b | `ollama pull llama3:8b` |

**Recommended first pull:**
```bash
ollama pull llama3:8b
```

Check available models:
```bash
ollama list
```

### Step 3: Start Ollama Service

**Windows:**
- Ollama runs automatically as a service
- Verify it's running: Open http://127.0.0.1:11434/api/tags in your browser
- You should see a JSON list of your pulled models

**macOS/Linux:**
```bash
ollama serve
```

### Step 4: Install Node.js Dependencies

Navigate to your Cyber Term project directory and install dependencies:

```bash
cd "c:\Users\sk047\OneDrive\Desktop\test"
npm install
```

This will install:
- `express` - Backend HTTP server
- `cors` - Cross-Origin Resource Sharing support

### Step 5: Start the Backend Server

```bash
npm start
```

You should see output like:
```
╔════════════════════════════════════════════╗
║  Cyber Term v2.0 - Ollama Bridge Server   ║
╠════════════════════════════════════════════╣
║  Backend: http://127.0.0.1:3000            ║
║  Ollama:  http://127.0.0.1:11434           ║
╠════════════════════════════════════════════╣
║  Open http://127.0.0.1:3000/index.html in  ║
║  your browser to start chatting            ║
╚════════════════════════════════════════════╝
```

### Step 6: Open in Browser

Open your web browser and navigate to:
```
http://127.0.0.1:3000/index.html
```

---

## Usage

### Sending Messages

1. **Text Input**: Type your message in the input field
2. **Press SEND**: Click the SEND button or press Enter
3. **Wait for Response**: The AI will show a "Thinking..." indicator while generating
4. **View Response**: The AI response appears in the chat area

### Performance Modes

Select a performance mode from the left sidebar to control which AI model is used:

- **Auto** → Uses `llama3:8b` (balanced, ~4GB VRAM)
- **Fast** → Uses `phi3:mini` (lightweight, ~2GB VRAM) - *Fastest responses*
- **Clean** → Uses `gemma:7b` (efficient, ~4GB VRAM)
- **Heavy** → Uses `qwen2.5:14b` (powerful, ~10GB VRAM) - *Best quality*
- **All-rounder** → Uses `llama3:8b` (versatile, ~4GB VRAM)

*Note: Models require available system VRAM. Start with smaller models if you have limited memory.*

### Features (Preserved)

✓ **Text Chat** - Ask questions and get AI responses
✓ **Conversation History** - Context is preserved across messages
✓ **Voice Input** - Use the 🎤 button for speech-to-text
✓ **Voice Output** - Click the 🔊 button to hear responses
✓ **File Upload** - Attach files and images with the 📎 button
✓ **Virtual Keyboard** - Full keyboard interface at bottom
✓ **System Stats** - Real-time monitoring display
✓ **Notifications** - Status updates and alerts

---

## Architecture

```
┌─────────────────────────────────────────────┐
│           Web Browser (Frontend)            │
│  - index.html                               │
│  - script.js (Vanilla JavaScript)           │
│  - style.css (Styling)                      │
└──────────────┬──────────────────────────────┘
               │ HTTP/JSON (fetch)
               ↓
┌──────────────────────────────────────────────┐
│    Node.js Backend Bridge (port 3000)        │
│  - server.js (Express.js)                    │
│  - /api/chat endpoint                        │
│  - /api/health endpoint                      │
│  - /api/models endpoint                      │
└──────────────┬──────────────────────────────┘
               │ HTTP/JSON (fetch)
               ↓
┌──────────────────────────────────────────────┐
│    Ollama Server (http://127.0.0.1:11434)   │
│  - /api/chat endpoint                        │
│  - /api/tags endpoint                        │
│  - Local LLM models (llama3, phi3, etc.)     │
└──────────────────────────────────────────────┘
```

### Communication Flow

1. **User Input** → Browser sends text to backend via `/api/chat`
2. **Backend Processing** → Backend adds message to history and calls Ollama
3. **Model Inference** → Ollama runs the selected model with context
4. **Response** → Backend returns AI response with updated history
5. **Display** → Browser shows response and updates conversation

---

## API Endpoints

### POST /api/chat
**Request:**
```json
{
  "message": "What is AI?",
  "mode": "auto",
  "history": [
    { "role": "user", "content": "..." },
    { "role": "assistant", "content": "..." }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "response": "AI (Artificial Intelligence) is...",
  "model": "llama3:8b",
  "updatedHistory": [...]
}
```

### GET /api/health
**Response:**
```json
{
  "status": "ok",
  "ollama": "connected",
  "models": ["llama3:8b", "phi3:mini", "gemma:7b"],
  "url": "http://127.0.0.1:11434"
}
```

### GET /api/models
**Response:**
```json
{
  "success": true,
  "models": [
    { "name": "llama3:8b", "size": 4700000000, ... },
    ...
  ]
}
```

---

## Troubleshooting

### "Ollama server is not running"
**Solution:**
1. Verify Ollama is installed
2. On Windows, check Services or taskbar
3. On Mac/Linux, run `ollama serve` in a terminal
4. Test connection: Open http://127.0.0.1:11434/api/tags

### "Model not found"
**Solution:**
```bash
ollama pull llama3:8b
ollama list  # Verify it was pulled
```

### "Cannot connect to backend"
**Solution:**
1. Verify Node.js is installed: `node --version`
2. Check dependencies: `npm install`
3. Restart backend: `npm start`
4. Verify running: Open http://127.0.0.1:3000/api/health

### Browser shows "TypeError: fetch failed"
**Solution:**
1. Check backend is running on port 3000
2. Check browser console (F12 → Console tab)
3. Verify CORS settings in server.js (already enabled)

### Slow responses
**Solution:**
1. Use "Fast" mode (phi3:mini) for better performance
2. Ensure no other heavy processes are running
3. Check available VRAM: `ollama list` (models show size)
4. Consider using a smaller model

### "Request timeout"
**Solution:**
1. Backend timeout set to 2 minutes (120 seconds)
2. Large models may take longer on first run
3. For very slow systems, increase REQUEST_TIMEOUT in server.js

---

## Model Specifications

| Model | Size | Speed | Quality | VRAM |
|-------|------|-------|---------|------|
| phi3:mini | 2.7B | ⭐⭐⭐⭐⭐ | ⭐⭐ | ~2GB |
| gemma:7b | 5.5GB | ⭐⭐⭐ | ⭐⭐⭐ | ~4GB |
| llama3:8b | 4.7GB | ⭐⭐⭐ | ⭐⭐⭐⭐ | ~6GB |
| qwen2.5:14b | 8.5GB | ⭐⭐ | ⭐⭐⭐⭐⭐ | ~10GB |

---

## Production Considerations

✓ **Local-only binding** - Server runs on 127.0.0.1 (localhost only)
✓ **CORS enabled** - Cross-origin requests from browser allowed
✓ **Error handling** - Graceful error messages for all failure scenarios
✓ **Timeout protection** - 2-minute timeout prevents hanging requests
✓ **Input validation** - Message validation prevents empty requests
✓ **Model mapping** - Performance modes map to appropriate models

⚠️ **Security Notes:**
- This setup is for local use only
- For production deployment, add authentication
- Run behind a reverse proxy with SSL/TLS
- Implement rate limiting
- Add request logging and monitoring

---

## Performance Tips

1. **First Run**: Initial model loading may take 10-30 seconds
2. **Warm Cache**: Subsequent requests are faster (model stays in memory)
3. **Lower Latency**: Fast mode is best for real-time conversation
4. **Better Answers**: Heavy mode provides more thoughtful responses
5. **Monitor Resources**: Use system monitor to watch VRAM usage

---

## File Structure

```
test/
├── index.html              # Main UI
├── script.js               # Frontend logic (703 lines)
├── style.css               # Styling
├── server.js               # Backend bridge (Node.js)
├── package.json            # Dependencies
├── README-SETUP.md         # Original setup notes
└── README-OLLAMA-SETUP.md  # This file
```

---

## Quick Troubleshooting Checklist

- [ ] Ollama installed and running
- [ ] At least one model pulled with `ollama pull llama3:8b`
- [ ] Node.js installed (v14+)
- [ ] Dependencies installed: `npm install`
- [ ] Backend started: `npm start`
- [ ] Browser can access http://127.0.0.1:3000/index.html
- [ ] No error messages in browser console (F12)
- [ ] No error messages in terminal/Node.js output

---

## Getting Help

1. **Check browser console**: Press F12, click Console tab
2. **Check server logs**: Look at terminal output from `npm start`
3. **Verify Ollama**: Open http://127.0.0.1:11434/api/tags
4. **Test API directly**:
   ```bash
   curl http://127.0.0.1:3000/api/health
   ```

---

## Next Steps

- 🎨 Customize the UI in `style.css`
- 🧠 Add new models in MODEL_MAP in `server.js`
- 🔌 Extend with additional Ollama endpoints
- 📊 Add analytics or conversation logging
- 🚀 Deploy with Docker for consistency

---

**Cyber Term v2.0 - Connected to Ollama** ✓
