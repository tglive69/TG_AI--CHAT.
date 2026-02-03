# Cyber Term v2.0 - Quick Reference

## Start Here

### Windows
```cmd
# Double-click: START-CYBER-TERM.bat
# OR from command prompt:
npm start
```

### macOS/Linux
```bash
chmod +x start-cyber-term.sh
./start-cyber-term.sh
# OR manually:
npm start
```

---

## Pre-Flight Checklist

### 1. Ollama Running?
**Windows:** Check taskbar or run services
**macOS/Linux:** `ps aux | grep ollama`

### 2. Model Installed?
```bash
ollama list
```

If not:
```bash
ollama pull llama3:8b
```

### 3. Node.js Installed?
```bash
node --version
```

If not: Download from https://nodejs.org/

### 4. Dependencies Installed?
```bash
npm install
```

---

## Startup Commands

| Step | Command | Expected Output |
|------|---------|-----------------|
| 1 | Start Ollama | Service running (auto on Windows) |
| 2 | Pull model | `ollama pull llama3:8b` → ✓ Success |
| 3 | Install deps | `npm install` → Packages installed |
| 4 | Start backend | `npm start` → Server at :3000 |
| 5 | Open browser | http://127.0.0.1:3000/index.html |

---

## Testing API Endpoints

### Health Check
```bash
curl http://127.0.0.1:3000/api/health
```

Expected:
```json
{ "status": "ok", "ollama": "connected", "models": [...] }
```

### Send Message
```bash
curl -X POST http://127.0.0.1:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hello",
    "mode": "auto",
    "history": []
  }'
```

---

## Model Reference

| Mode | Model | Speed | Quality | VRAM | Use When |
|------|-------|-------|---------|------|----------|
| **Fast** | phi3:mini | ⭐⭐⭐⭐⭐ | ⭐⭐ | ~2GB | Quick answers |
| **Clean** | gemma:7b | ⭐⭐⭐ | ⭐⭐⭐ | ~4GB | Balanced |
| **Auto** | llama3:8b | ⭐⭐⭐ | ⭐⭐⭐⭐ | ~6GB | Default |
| **All-rounder** | llama3:8b | ⭐⭐⭐ | ⭐⭐⭐⭐ | ~6GB | Best all-around |
| **Heavy** | qwen2.5:14b | ⭐⭐ | ⭐⭐⭐⭐⭐ | ~10GB | Detailed answers |

---

## Common Issues & Fixes

### "Cannot reach backend"
```bash
# Check if Node.js server is running
curl http://127.0.0.1:3000/api/health

# If fails, restart:
npm start
```

### "Ollama not responding"
```bash
# Check if Ollama is running
curl http://127.0.0.1:11434/api/tags

# Start Ollama (macOS/Linux):
ollama serve

# Windows: Start from taskbar or services
```

### "Model not found"
```bash
# List installed models
ollama list

# Pull missing model
ollama pull llama3:8b
```

### "Request timeout"
- Model is slow or VRAM insufficient
- Try "Fast" mode (phi3:mini)
- Restart Ollama to free memory
- Close other applications

### Slow responses
- Use "Fast" mode for quicker replies
- Ensure Ollama is fresh (restart)
- Check system resources (RAM/CPU)
- Close other applications

---

## File Structure

```
test/
├── index.html                    # Main UI (unchanged)
├── script.js                     # Frontend logic (Ollama integration)
├── style.css                     # Styling (unchanged)
├── server.js                     # Backend bridge (NEW)
├── package.json                  # Dependencies (NEW)
│
├── START-CYBER-TERM.bat          # Windows launcher
├── start-cyber-term.sh           # macOS/Linux launcher
│
├── README-SETUP.md               # Original setup notes
├── README-OLLAMA-SETUP.md        # Complete setup guide
├── IMPLEMENTATION-DETAILS.md     # Technical deep-dive
└── QUICK-REFERENCE.md            # This file
```

---

## Feature Matrix

| Feature | Status | Notes |
|---------|--------|-------|
| **Chat** | ✓ | Powered by Ollama models |
| **Model Switching** | ✓ | 5 performance modes |
| **Context History** | ✓ | Preserves conversation |
| **Thinking Animation** | ✓ | Visual feedback |
| **Voice Input** | ✓ | 🎤 Still works |
| **Voice Output** | ✓ | 🔊 Still works |
| **File Upload** | ✓ | 📎 Still works |
| **Virtual Keyboard** | ✓ | Full QWERTY keyboard |
| **System Stats** | ✓ | CPU/Memory display |
| **Notifications** | ✓ | Status alerts |

---

## Backend Architecture

```
Browser
  │
  ├─ GET  /index.html      (UI)
  ├─ POST /api/chat         (Send message)
  ├─ GET  /api/health       (Check status)
  └─ GET  /api/models       (List models)
  │
  └──→ Node.js:3000 (Express.js)
       │
       ├─ Request validation
       ├─ Model selection
       ├─ Error handling
       └─ History management
       │
       └──→ Ollama:11434
            │
            ├─ /api/chat (Execute)
            ├─ /api/tags (List)
            └─ /api/pull (Install)
```

---

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Enter` | Send message |
| `Shift+Enter` | New line in input |
| `Tab` | Next input field |
| Click mode button | Switch performance mode |
| 🎤 Button | Toggle voice input |
| 🔊 Button | Toggle voice output |
| 📎 Button | Attach file/image |

---

## Terminal Commands

### Installation
```bash
npm install
```

### Start Backend
```bash
npm start
```

### Check Ollama
```bash
# List models
ollama list

# Pull model
ollama pull llama3:8b

# Start service (Linux/macOS)
ollama serve
```

### Test API
```bash
# Health check
curl http://127.0.0.1:3000/api/health

# Send message
curl -X POST http://127.0.0.1:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Hi","mode":"auto","history":[]}'
```

### Stop Backend
```bash
# Windows: Close terminal or Ctrl+C
# macOS/Linux: Ctrl+C in terminal
```

---

## Configuration

### Backend Settings (server.js)

```javascript
const PORT = 3000;
const OLLAMA_URL = 'http://127.0.0.1:11434';
const REQUEST_TIMEOUT = 120000;  // 2 minutes

const MODEL_MAP = {
    'auto': 'llama3:8b',
    'fast': 'phi3:mini',
    'clean': 'gemma:7b',
    'heavy': 'qwen2.5:14b',
    'all-rounder': 'llama3:8b'
};
```

### Frontend Settings (script.js)

```javascript
const BACKEND_URL = 'http://127.0.0.1:3000';
let conversationHistory = [];  // Context storage
let isProcessing = false;      // Send state
```

---

## Browser Console Debugging

Press `F12` → Console tab to see:

```javascript
// Check conversation history
console.log(conversationHistory);

// Check current mode
console.log(currentMode);

// Test fetch manually
fetch('http://127.0.0.1:3000/api/health')
  .then(r => r.json())
  .then(d => console.log(d));
```

---

## Performance Tips

1. **First Run:** Model loads into VRAM (~30s wait)
2. **Second Response:** Faster (model warm)
3. **Long Conversations:** May slow down (history context grows)
4. **Fast Mode:** Best for real-time chat
5. **Heavy Mode:** Best for complex questions
6. **Auto Mode:** Good default balance

---

## System Requirements

| Component | Minimum | Recommended |
|-----------|---------|-------------|
| CPU | 2 cores | 4+ cores |
| RAM | 4GB | 8GB+ |
| Storage | 10GB | 20GB+ |
| Network | Localhost | Local LAN |
| Browser | Modern | Latest |

---

## Support Files

- **README-OLLAMA-SETUP.md** - Full setup walkthrough
- **IMPLEMENTATION-DETAILS.md** - Technical architecture
- **README-SETUP.md** - Original UI setup notes

---

## Quick Troubleshoot Tree

```
Cyber Term won't start?
├─ Backend fails?
│  ├─ npm install → ✓
│  └─ npm start → ✓
├─ Browser won't load?
│  └─ Check: http://127.0.0.1:3000/index.html
└─ Shows error message?
   ├─ "Ollama not connected"
   │  └─ Start Ollama service
   ├─ "Model not found"
   │  └─ ollama pull llama3:8b
   └─ Other error
      └─ Check browser console (F12)
```

---

## Useful Links

- **Ollama:** https://ollama.ai/
- **Node.js:** https://nodejs.org/
- **Browser Console:** F12 key
- **Localhost:** http://127.0.0.1:3000/
- **Ollama API:** http://127.0.0.1:11434/

---

**Version:** 2.0 (Ollama Integration)  
**Last Updated:** January 20, 2026  
**Status:** ✓ Ready to Use
