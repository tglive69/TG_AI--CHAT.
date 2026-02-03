# 🚀 CYBER TERM v2.0 WITH OLLAMA - VISUAL GUIDE

## Architecture Diagram


╔══════════════════════════════════════════════════════════════════╗
║                    CYBER TERM v2.0 SYSTEM                       ║
╚══════════════════════════════════════════════════════════════════╝

┌─────────────────────────────────────────────────────────────────┐
│                     WEB BROWSER (Frontend)                      │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │  index.html (UI) + script.js (Ollama Integration)         │   │
│ │                                                           │   │
│ │  ┌─────────────────────────────────────────────────────┐ │   │
│ │  │  Chat Area                                          │ │   │
│ │  │  User:  "What is AI?"                              │ │   │
│ │  │  AI:    "AI is Artificial Intelligence..."         │ │   │
│ │  └─────────────────────────────────────────────────────┘ │   │
│ │                                                           │   │
│ │  Input: [___________] [SEND]  [Performance Mode]        │   │
│ │  Features: 🎤 🔊 📎 [Virtual Keyboard]                 │   │
│ └───────────────────────────────────────────────────────────┘   │
│                             ↕                                    │
│                     fetch() JSON Calls                           │
│                             ↕                                    │
└─────────────────────────────────────────────────────────────────┘
                             ↕
        ╔═══════════════════════════════════════╗
        ║  Node.js Backend Bridge (port 3000)   ║
        ║  Express.js + server.js               ║
        ║                                       ║
        ║  • Request validation                 ║
        ║  • Model selection                    ║
        ║  • Error handling                     ║
        ║  • History management                 ║
        ║  • CORS enabled                       ║
        ╚═══════════════════════════════════════╝
                             ↕
        ╔═══════════════════════════════════════╗
        ║  Ollama Server http://127.0.0.1:11434║
        ║  LLM Runtime                          ║
        ║                                       ║
        ║  • llama3:8b (Auto/All-rounder)      ║
        ║  • phi3:mini (Fast)                  ║
        ║  • gemma:7b (Clean)                  ║
        ║  • qwen2.5:14b (Heavy)               ║
        ║                                       ║
        ║  [Model Inference Engine]             ║
        ╚═══════════════════════════════════════╝

---

## Data Flow Example

### When User Sends: "Hello, how are you?"


USER TYPES & PRESSES SEND
           ↓
   ┌──────────────────────────────────┐
   │ Frontend: handleSend()           │
   │ - Disable send button            │
   │ - Display user message           │
   │ - Show "Thinking..." animation   │
   └──────────────────────────────────┘
           ↓ fetch() POST
   ┌──────────────────────────────────┐
   │ Backend: /api/chat               │
   │ - Receive: message, mode, history│
   │ - Select model (e.g., llama3:8b) │
   │ - Build context array            │
   │ - Validate inputs                │
   └──────────────────────────────────┘
           ↓ fetch() POST
   ┌──────────────────────────────────┐
   │ Ollama: /api/chat                │
   │ - Load model into VRAM           │
   │ - Process prompt                 │
   │ - Generate response              │
   │ - Stream/return tokens           │
   └──────────────────────────────────┘
           ↓ JSON Response
   ┌──────────────────────────────────┐
   │ Backend Response                 │
   │ - success: true                  │
   │ - response: "Hello! I'm..."     │
   │ - model: "llama3:8b"             │
   │ - updatedHistory: [...]          │
   └──────────────────────────────────┘
           ↓ JSON Response
   ┌──────────────────────────────────┐
   │ Frontend Display:                │
   │ - Remove "Thinking..." animation │
   │ - Display AI response            │
   │ - Update conversation history    │
   │ - Enable send button             │
   │ - Optional: Speak response (🔊) │
   └──────────────────────────────────┘
```

---

## File Organization


📁 test/ (Your Cyber Term Folder)
│
├─ 🚀 START HERE
│  ├─ START-CYBER-TERM.bat      ← Double-click (Windows)
│  └─ start-cyber-term.sh        ← Run chmod +x, then execute
│
├─ 📖 DOCUMENTATION
│  ├─ GETTING-STARTED.md         ← Read this first!
│  ├─ QUICK-REFERENCE.md         ← Quick lookups
│  ├─ README-OLLAMA-SETUP.md     ← Complete setup guide
│  ├─ IMPLEMENTATION-DETAILS.md  ← Technical deep-dive
│  └─ README-SETUP.md            ← Original notes
│
├─ 🌐 FRONTEND (Unchanged)
│  ├─ index.html                 ← Main UI
│  ├─ style.css                  ← Styling
│  └─ script.js                  ← Enhanced with Ollama integration
│
├─ 🔧 BACKEND (NEW)
│  ├─ server.js                  ← Express.js bridge
│  └─ package.json               ← Node.js dependencies
│
└─ 📋 Configuration
   └─ (All configured, no manual changes needed!)
```

---

## Setup Flowchart


START
  │
  ├─→ [Ollama Installed?] ─NO→  Download & Install Ollama
  │                               ↓
  │                           ollama pull llama3:8b
  │                               ↓
  │   [YES] ←─────────────────────┘
  │
  ├─→ [Node.js Installed?] ─NO→  Download & Install Node.js
  │                               ↓
  │   [YES] ←─────────────────────┘
  │
  ├─→ Navigate to Project Folder
  │
  ├─→ npm install
  │   (Install dependencies)
  │
  ├─→ npm start
  │   (Start backend on :3000)
  │
  ├─→ Open Browser
  │   http://127.0.0.1:3000/index.html
  │
  └─→ READY TO CHAT! 🎉
```

---

## Performance Mode Selector


┌─────────────────────────────────────────────────────────┐
│  PERFORMANCE MODE                                       │
│                                                         │
│  [Auto]         ← Default (balanced)                    │
│  [Fast]         ← Fastest (2GB VRAM)                    │
│  [Clean]        ← Efficient (4GB VRAM)                  │
│  [Heavy]        ← Most powerful (10GB VRAM)             │
│  [All-rounder]  ← Best all-around                       │
│                                                         │
│  Current: AUTO                                          │
└─────────────────────────────────────────────────────────┘

         Click to switch models instantly!
         Backend adapts on next message sent.

## Chat Interface


┌────────────────────────────────────────────────────────────┐
│ CHAT HISTORY                                               │
├────────────────────────────────────────────────────────────┤
│                                                            │
│ [SYSTEM] ✓ Ollama connected | Models: llama3:8b           │
│                                                            │
│ You:     "What is machine learning?"                       │
│                                                            │
│ AI:      "Machine learning is a subset of artificial      │
│          intelligence that enables systems to learn from  │
│          data..."                                          │
│                                                            │
│ You:     "Give me an example"                              │
│                                                            │
│ [AI]     🤔 Thinking...                    ←─ Animated     │
│                                                            │
│ (Scroll to see more)                                       │
└────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────┐
│ INPUT AREA                                                 │
├────────────────────────────────────────────────────────────┤
│                                                            │
│ 🎤 🔊 [________________________] 📎 [SEND]               │
│   ↑   ↑          ↑               ↑    ↑                   │
│  Mic Speaker  Your Message    File  Send                 │
│  Input Output   (Type here)   Upload Button              │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

---

## Error Messages & Fixes

┌─────────────────────────────────────────────────────────┐
│ SCENARIO: Click SEND but nothing happens                │
├─────────────────────────────────────────────────────────┤
│ Possible Causes:                                        │
│ ❌ Backend not running                                   │
│ ❌ Ollama not running                                    │
│ ❌ Network connectivity issue                           │
│                                                         │
│ Fix:                                                    │
│ 1. Check terminal: npm start output                    │
│ 2. Verify: http://127.0.0.1:3000/api/health           │
│ 3. Verify: http://127.0.0.1:11434/api/tags            │
│ 4. Restart both services                              │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ ERROR: "Model 'llama3:8b' not found"                    │
├─────────────────────────────────────────────────────────┤
│ Cause:   Model not installed on Ollama                  │
│                                                         │
│ Fix:     ollama pull llama3:8b                         │
│          ollama list     (verify installation)         │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ ERROR: "Request timeout"                                │
├─────────────────────────────────────────────────────────┤
│ Cause:   Ollama taking > 2 minutes to respond          │
│          (Model too large for available VRAM)          │
│                                                         │
│ Fix:     1. Switch to "Fast" mode (phi3:mini)         │
│          2. Close other applications                  │
│          3. Increase system RAM or buy larger RAM     │
└─────────────────────────────────────────────────────────┘
```

---

## Performance Comparison

MODEL SELECTION GUIDE

┌──────────────┬─────────────┬────────┬──────────┬──────┐
│ Mode         │ Model       │ Speed  │ Quality  │ VRAM │
├──────────────┼─────────────┼────────┼──────────┼──────┤
│ 🚀 Fast      │ phi3:mini   │ ⚡⚡⚡⚡⚡ │ ⭐⭐    │ 2GB  │
├──────────────┼─────────────┼────────┼──────────┼──────┤
│ ⚖️ Clean     │ gemma:7b    │ ⚡⚡⚡  │ ⭐⭐⭐  │ 4GB  │
├──────────────┼─────────────┼────────┼──────────┼──────┤
│ ✓ Auto       │ llama3:8b   │ ⚡⚡⚡  │ ⭐⭐⭐⭐ │ 6GB  │
├──────────────┼─────────────┼────────┼──────────┼──────┤
│ 🏆 All-rounder│ llama3:8b  │ ⚡⚡⚡  │ ⭐⭐⭐⭐ │ 6GB  │
├──────────────┼─────────────┼────────┼──────────┼──────┤
│ 💪 Heavy     │ qwen2.5:14b │ ⚡⚡   │ ⭐⭐⭐⭐⭐ │ 10GB │
└──────────────┴─────────────┴────────┴──────────┴──────┘

Choose based on:
- Your available VRAM
- Response speed needs
- Answer quality requirements

## Troubleshooting Decision Tree

Cyber Term not working?
│
├─ Frontend won't load?
│  ├─ Check: http://127.0.0.1:3000/index.html loads
│  └─ Fix: npm start (backend must be running)
│
├─ Shows "Ollama not connected"?
│  ├─ Check: http://127.0.0.1:11434/api/tags works
│  └─ Fix: Start Ollama service
│
├─ Shows "Model not found"?
│  ├─ Check: ollama list
│  └─ Fix: ollama pull llama3:8b
│
├─ Shows timeout error?
│  ├─ Check: Available VRAM
│  └─ Fix: Switch to "Fast" mode
│
├─ Browser shows errors (F12)?
│  ├─ Check: Browser console for messages
│  └─ Fix: Restart npm start and Ollama
│
└─ Still broken?
   ├─ See: QUICK-REFERENCE.md → Troubleshooting
   └─ See: README-OLLAMA-SETUP.md → Troubleshooting
```

---

## Quick Commands Reference

```
╔════════════════════════════════════════════════════════════╗
║                    COMMON COMMANDS                        ║
╚════════════════════════════════════════════════════════════╝

OLLAMA COMMANDS:
  ollama pull llama3:8b        Pull/download model
  ollama list                  List installed models
  ollama serve                 Start Ollama (macOS/Linux)

NODE.js COMMANDS:
  npm install                  Install dependencies
  npm start                    Start backend server
  node --version               Check Node.js version

TESTING COMMANDS:
  curl http://127.0.0.1:3000/api/health
  curl http://127.0.0.1:11434/api/tags

BROWSER:
  http://127.0.0.1:3000/index.html  ← Main URL
  http://127.0.0.1:3000/api/health  ← Health check
```

---

## First 5 Minutes

```
⏱️  MINUTE 1: Verify Ollama
  $ ollama list
  → Shows installed models

⏱️  MINUTE 2: Verify Node.js
  $ node --version
  $ npm --version

⏱️  MINUTE 3: Install Dependencies
  $ npm install
  → Installs express and cors

⏱️  MINUTE 4: Start Backend
  $ npm start
  → Backend runs on :3000

⏱️  MINUTE 5: Chat!
  → Open http://127.0.0.1:3000/index.html
  → Type a message and click SEND
  → Get AI response!
```

---

## System Status Dashboard

```
┌──────────────────────────────────────┐
│  SYSTEM STATUS                       │
├──────────────────────────────────────┤
│                                      │
│ Backend Server:  ✓ Running           │
│ Backend Port:    ✓ 3000              │
│ Ollama Service:  ✓ Running           │
│ Ollama Port:     ✓ 11434             │
│ Connection:      ✓ OK                │
│ Selected Mode:   ✓ Auto (llama3:8b)  │
│ Models Available:✓ 3 installed       │
│                                      │
│ ┌────────────────────────────────┐  │
│ │ CPU Usage:   45%  [████░░░░░░] │  │
│ │ Memory:      62%  [██████░░░░░] │  │
│ └────────────────────────────────┘  │
│                                      │
│ Status: READY TO CHAT                │
└──────────────────────────────────────┘
```

---

## Features Matrix

```
┌─────────────────────┬─────────┬──────────────────────┐
│ Feature             │ Status  │ Notes                │
├─────────────────────┼─────────┼──────────────────────┤
│ AI Chat             │ ✅ Full │ Via Ollama           │
│ Model Switching     │ ✅ Full │ 5 performance modes  │
│ Context Memory      │ ✅ Full │ Full conversation    │
│ Voice Input         │ ✅ Full │ Speech recognition   │
│ Voice Output        │ ✅ Full │ Text-to-speech       │
│ File Upload         │ ✅ Full │ Images & files       │
│ Virtual Keyboard    │ ✅ Full │ QWERTY keyboard      │
│ System Stats        │ ✅ Full │ CPU/Memory display   │
│ Notifications       │ ✅ Full │ Status alerts        │
│ Error Handling      │ ✅ Full │ Graceful recovery    │
│ Responsive UI       │ ✅ Full │ Mobile-friendly      │
│ Keyboard Shortcuts  │ ✅ Full │ Enter/Shift+Enter    │
└─────────────────────┴─────────┴──────────────────────┘
```

---

## Model Details

```
┌─────────────────────────────────────────────────────────┐
│ LLAMA3:8B (Default Model)                               │
├─────────────────────────────────────────────────────────┤
│ Size: 4.7GB                                             │
│ VRAM: ~6GB                                              │
│ Speed: Medium                                           │
│ Quality: Excellent (⭐⭐⭐⭐)                           │
│ Best For: General conversation, coding help            │
│ Uses: Auto, All-rounder modes                          │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ PHI3:MINI (Fast Model)                                  │
├─────────────────────────────────────────────────────────┤
│ Size: 2.7GB                                             │
│ VRAM: ~2GB                                              │
│ Speed: Very fast (⚡⚡⚡⚡⚡)                          │
│ Quality: Good (⭐⭐)                                    │
│ Best For: Quick responses, low resource systems        │
│ Uses: Fast mode                                         │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ QWEN2.5:14B (Heavy Model)                               │
├─────────────────────────────────────────────────────────┤
│ Size: 8.5GB                                             │
│ VRAM: ~10GB                                             │
│ Speed: Slow (⚡⚡)                                      │
│ Quality: Excellent (⭐⭐⭐⭐⭐)                         │
│ Best For: Complex questions, detailed answers         │
│ Uses: Heavy mode                                        │
└─────────────────────────────────────────────────────────┘
```

---

## One-Liner Quick Start

```bash
# Install dependencies and start
npm install && npm start

# Then open in browser:
# http://127.0.0.1:3000/index.html
```

---

## Support Matrix

```
Problem                    Quick Fix              Detailed Help
──────────────────────────────────────────────────────────────────
Frontend won't load        npm start              GETTING-STARTED.md
Model not found            ollama pull llama3:8b README-OLLAMA-SETUP.md
Slow responses            Switch to Fast mode    QUICK-REFERENCE.md
API errors                Check console (F12)    IMPLEMENTATION-DETAILS.md
General questions         Read docs              See docs/ folder
```

---

**Ready to go! Follow the Quick Start at the top of GETTING-STARTED.md** 🚀
