document.addEventListener('DOMContentLoaded', () => {

    console.log('[Init] DOMContentLoaded fired, script.js active');

    window.addEventListener('error', (event) => {
        console.error('[Global Error]', event.message, event.error);
    });

    window.addEventListener('unhandledrejection', (event) => {
        console.error('[Unhandled Promise]', event.reason);
    });

    // --- Clock Logic ---
    function updateClock() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { hour12: true });
        const dateString = now.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });

        document.getElementById('clock').textContent = timeString;
        document.getElementById('date').textContent = dateString.toUpperCase();
    }
    setInterval(updateClock, 1000);
    updateClock();

    // --- Chat System Variables ---
    const inputField = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const chatHistory = document.getElementById('chat-history');

    if (!inputField || !sendBtn || !chatHistory) {
        console.error('[Init] Critical element missing', { inputField, sendBtn, chatHistory });
    }

    if (inputField) {
        inputField.setAttribute('tabindex', '0');
        inputField.focus();
    }

    if (sendBtn) {
        sendBtn.disabled = false;
    }

    // Ollama backend configuration
    const BACKEND_URL = 'http://127.0.0.1:3000';
    let conversationHistory = [];
    let isProcessing = false;

    // Initialize system status
    checkOllamaConnection();

    // --- Keyboard System Variables ---
    const keys = document.querySelectorAll('.key');
    let capsLock = false;
    let isShift = false;

    // --- Performance Mode Logic ---
    const modeBtns = document.querySelectorAll('.mode-btn');
    const currentModeDisplay = document.getElementById('current-mode-display');
    let currentMode = 'auto';

    // Typing Stats for "Auto" Mode
    let keyPressCount = 0;
    let lastKeyTime = Date.now();

    // --- 1. Mode Switching ---
    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentMode = btn.dataset.mode;
            currentModeDisplay.textContent = currentMode.toUpperCase();

            // Add system log message
            addSystemMessage(`Performance mode switched to: ${currentMode.toUpperCase()}`);
        });
    });

    // Simulated Auto Mode Logic
    function evaluateAutoMode() {
        try {
            if (currentMode !== 'auto') return;

            const now = Date.now();
            const timeDiff = now - lastKeyTime;
            lastKeyTime = now;

            // Calculate approximate words per minute or intensity
            if (timeDiff < 150) { // Fast typing
                updateAutoDisplay("FAST");
            } else if (inputField.value.length > 50) {
                updateAutoDisplay("HEAVY");
            } else {
                updateAutoDisplay("CLEAN");
            }
        } catch (err) {
            console.warn('[AutoMode] Eval failed', err);
        }
    }

    function updateAutoDisplay(virtualMode) {
        try {
            if (currentMode === 'auto' && currentModeDisplay) {
                currentModeDisplay.textContent = `AUTO (${virtualMode})`;
            }
        } catch (err) {
            console.warn('[AutoMode] Display failed', err);
        }
    }

    // --- 2. Chat Functionality ---

    // Smart scroll helper - only scrolls if user is near bottom
    function shouldAutoScroll() {
        try {
            if (!chatHistory) return false;
            const threshold = 100; // pixels from bottom
            const position = chatHistory.scrollTop + chatHistory.clientHeight;
            const bottom = chatHistory.scrollHeight;
            return (bottom - position) < threshold;
        } catch (err) {
            console.warn('[Scroll] Check failed', err);
            return true; // Default to scroll on error
        }
    }

    function scrollToBottom() {
        try {
            if (!chatHistory) return;
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    chatHistory.scrollTop = chatHistory.scrollHeight;
                    console.log('[Scroll] Executed');
                });
            });
        } catch (err) {
            console.warn('[Scroll] Failed', err);
        }
    }

    // Check Ollama connection status
    async function checkOllamaConnection() {
        try {
            const response = await fetch(`${BACKEND_URL}/api/health`);
            const data = await response.json();

            if (data.status === 'ok' && data.ollama === 'connected') {
                addSystemMessage(`✓ Ollama connected | Models available: ${data.models.join(', ') || 'None pulled yet'}`);
                return true;
            } else {
                addSystemMessage('⚠ Ollama connection failed. Make sure Ollama is running.');
                return false;
            }
        } catch (error) {
            addSystemMessage('⚠ Cannot reach backend server. Make sure Node.js server is running on port 3000.');
            return false;
        }
    }

    function addMessage(text, type) {
        try {
            if (!chatHistory || !text) return;

            const shouldScroll = shouldAutoScroll();

            const msgDiv = document.createElement('div');
            msgDiv.className = `msg ${type}`;

            const contentDiv = document.createElement('div');
            contentDiv.className = 'msg-content';
            contentDiv.textContent = text;

            msgDiv.appendChild(contentDiv);
            chatHistory.appendChild(msgDiv);

            if (shouldScroll) {
                scrollToBottom();
            }
        } catch (err) {
            console.warn('[Message] Add failed', err);
        }
    }

    function addSystemMessage(text) {
        try {
            if (!chatHistory || !text) return;

            const shouldScroll = shouldAutoScroll();

            const msgDiv = document.createElement('div');
            msgDiv.style.textAlign = 'center';
            msgDiv.style.fontSize = '0.7rem';
            msgDiv.style.opacity = '0.5';
            msgDiv.style.margin = '10px 0';
            msgDiv.textContent = `[SYSTEM] ${text}`;
            chatHistory.appendChild(msgDiv);

            if (shouldScroll) {
                scrollToBottom();
            }
        } catch (err) {
            console.warn('[SysMsg] Add failed', err);
        }
    }

    function showThinking() {
        try {
            if (!chatHistory) return null;

            const shouldScroll = shouldAutoScroll();

            const thinkingDiv = document.createElement('div');
            thinkingDiv.className = 'msg ai thinking-msg';
            thinkingDiv.id = 'thinking-indicator';

            const contentDiv = document.createElement('div');
            contentDiv.className = 'msg-content';
            contentDiv.innerHTML = '<span class="thinking-dots">Thinking</span><span class="dot-anim">.</span><span class="dot-anim">.</span><span class="dot-anim">.</span>';

            thinkingDiv.appendChild(contentDiv);
            chatHistory.appendChild(thinkingDiv);

            if (shouldScroll) {
                scrollToBottom();
            }

            return thinkingDiv;
        } catch (err) {
            console.warn('[Thinking] Show failed', err);
            return null;
        }
    }

    function removeThinking() {
        try {
            const thinking = document.getElementById('thinking-indicator');
            if (thinking) thinking.remove();
        } catch (err) {
            console.warn('[Thinking] Remove failed', err);
        }
    }

    async function sendToOllama(message) {
        try {
            const response = await fetch(`${BACKEND_URL}/api/chat`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: message,
                    mode: currentMode,
                    history: conversationHistory
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to get response');
            }

            if (data.success) {
                conversationHistory = data.updatedHistory;
                return data.response;
            } else {
                throw new Error(data.error);
            }
        } catch (error) {
            console.error('Error communicating with backend:', error);
            throw error;
        }
    }

    // --- 3. Virtual Keyboard Engine ---

    // Map of special JS keys to DOM
    function getKeyElement(key) {
        try {
            let selector = `.key[data-key="${key}"]`;

            if (key === ' ') selector = `.key[data-key=" "]`;
            if (key.toLowerCase() === 'control') selector = `.key[data-key="Control"]`;

            let el = document.querySelector(selector);
            if (!el && key.length === 1) {
                el = document.querySelector(`.key[data-key="${key.toLowerCase()}"]`);
            }
            return el;
        } catch (err) {
            console.warn('[KeyElement] Get failed', err);
            return null;
        }
    }

    // Highlight Physical Key Press
    document.addEventListener('keydown', (e) => {
        try {
            const keyEl = getKeyElement(e.key);
            if (keyEl) keyEl.classList.add('active-key');

            if (e.key === 'CapsLock') toggleLock('caps');
            if (e.key === 'NumLock') toggleLock('num');
            if (e.key === 'ScrollLock') toggleLock('scroll');
            if (e.key === 'Shift') isShift = true;
        } catch (err) {
            console.warn('[PhysicalKeydown] Failed', err);
        }
    });

    document.addEventListener('keyup', (e) => {
        try {
            const keyEl = getKeyElement(e.key);
            if (keyEl) keyEl.classList.remove('active-key');
            if (e.key === 'Shift') isShift = false;
        } catch (err) {
            console.warn('[PhysicalKeyup] Failed', err);
        }
    });

    // Virtual Key Click Handler
    keys.forEach(key => {
        key.addEventListener('mousedown', (e) => {
            try {
                e.preventDefault();
                console.log('[VK] Key down', { key: key.dataset.key });

                const keyVal = key.dataset.key;

                // Visual feedback
                key.classList.add('active-key');
                setTimeout(() => key.classList.remove('active-key'), 100);

                handleVirtualInput(keyVal);
            } catch (err) {
                console.warn('[VirtualKey] Click failed', err);
            }
        });
    });

    function toggleLock(type) {
        try {
            if (type === 'caps') {
                capsLock = !capsLock;
                const keyCaps = document.getElementById('key-caps');
                if (keyCaps) keyCaps.classList.toggle('on', capsLock);
            }
            if (type === 'num') {
                const keyNum = document.getElementById('key-num');
                if (keyNum) keyNum.classList.toggle('on');
            }
            if (type === 'scroll') {
                const keyScroll = document.getElementById('key-scroll');
                if (keyScroll) keyScroll.classList.toggle('on');
            }
        } catch (err) {
            console.warn('[ToggleLock] Failed', err);
        }
    }

    function handleVirtualInput(keyVal) {
        try {
            // Handle Modifiers / Toggles
            if (keyVal === 'CapsLock') { toggleLock('caps'); return; }
            if (keyVal === 'NumLock') { toggleLock('num'); return; }
            if (keyVal === 'ScrollLock') { toggleLock('scroll'); return; }
            if (keyVal === 'Shift') {
                isShift = !isShift;
                const keyLshift = document.getElementById('key-lshift');
                const keyRshift = document.getElementById('key-rshift');
                if (keyLshift) keyLshift.classList.toggle('active-key');
                if (keyRshift) keyRshift.classList.toggle('active-key');
                return;
            }
            if (['Control', 'Alt', 'Meta', 'ContextMenu', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12', 'PrintScreen', 'Pause', 'Insert', 'Home', 'PageUp', 'Delete', 'End', 'PageDown'].includes(keyVal)) {
                return;
            }

            // Text Injection Logic
            let charToInsert = keyVal;

            // Handle Special Character Keys
            if (keyVal === 'Enter') {
                sendMessage();
                return;
            }
            if (keyVal === 'Backspace') {
                const start = inputField.selectionStart;
                const end = inputField.selectionEnd;
                const val = inputField.value;
                if (start === end && start > 0) {
                    inputField.value = val.slice(0, start - 1) + val.slice(end);
                    inputField.setSelectionRange(start - 1, start - 1);
                } else {
                    inputField.value = val.slice(0, start) + val.slice(end);
                    inputField.setSelectionRange(start, start);
                }
                return;
            }
            if (keyVal === 'Tab') {
                charToInsert = '\t';
            }
            if (keyVal === ' ') {
                charToInsert = ' ';
            }
            if (keyVal.length > 1 && !['Tab'].includes(keyVal)) {
                return;
            }

            // Handle Case (Caps/Shift) logic for letters
            if (charToInsert.length === 1) {
                const isLetter = /^[a-z]$/i.test(charToInsert);

                if (isLetter) {
                    if (capsLock !== isShift) {
                        charToInsert = charToInsert.toUpperCase();
                    } else {
                        charToInsert = charToInsert.toLowerCase();
                    }
                } else {
                    if (isShift) {
                        const shifts = {
                            '1': '!',
                            '2': '@',
                            '3': '#',
                            '4': '$',
                            '5': '%',
                            '6': '^',
                            '7': '&',
                            '8': '*',
                            '9': '(',
                            '0': ')',
                            '-': '_',
                            '=': '+',
                            '[': '{',
                            ']': '}',
                            '\\': '|',
                            ';': ':',
                            "'": '"',
                            ',': '<',
                            '.': '>',
                            '/': '?'
                        };
                        if (shifts[charToInsert]) charToInsert = shifts[charToInsert];
                    }
                }
            }

            // Insert text at cursor position
            const start = inputField.selectionStart;
            const end = inputField.selectionEnd;
            const val = inputField.value;
            inputField.value = val.slice(0, start) + charToInsert + val.slice(end);
            inputField.setSelectionRange(start + 1, start + 1);

            // Auto-scroll input
            inputField.scrollTop = inputField.scrollHeight;

            // Trigger Auto Mode calculation
            evaluateAutoMode();
        } catch (err) {
            console.warn('[VirtualInput] Handle failed', err);
        }
    }

    // --- 4. Voice Input (Microphone) ---
    const micBtn = document.getElementById('mic-btn');
    const waveformVisual = document.getElementById('waveform-visual');
    const listeningIndicator = document.getElementById('listening-indicator');

    let isListening = false;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition;

    if (SpeechRecognition && micBtn) {
        try {
            recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.interimResults = true;
            recognition.lang = 'en-US';

            recognition.onstart = () => {
                try {
                    isListening = true;
                    micBtn.classList.add('active');
                    if (listeningIndicator) listeningIndicator.classList.add('active');
                    if (waveformVisual) {
                        waveformVisual.style.opacity = '1';
                        waveformVisual.style.animation = 'wave 0.5s infinite';
                    }
                } catch (err) {
                    console.warn('[Mic] Onstart failed', err);
                }
            };

            recognition.onresult = (event) => {
                try {
                    let interimTranscript = '';
                    for (let i = event.resultIndex; i < event.results.length; i++) {
                        const transcript = event.results[i][0].transcript;
                        if (event.results[i].isFinal) {
                            inputField.value += (inputField.value ? ' ' : '') + transcript;
                        } else {
                            interimTranscript += transcript;
                        }
                    }
                    if (interimTranscript) {
                        inputField.placeholder = `${interimTranscript}...`;
                    }
                } catch (err) {
                    console.warn('[Mic] Onresult failed', err);
                }
            };

            recognition.onerror = (event) => {
                console.warn('[Mic] Error:', event.error);
            };

            recognition.onend = () => {
                try {
                    isListening = false;
                    micBtn.classList.remove('active');
                    if (listeningIndicator) listeningIndicator.classList.remove('active');
                    if (waveformVisual) {
                        waveformVisual.style.opacity = '0.5';
                        waveformVisual.style.animation = '';
                    }
                    inputField.placeholder = 'Ask me anything...';

                    if (inputField.value.trim()) {
                        sendMessage();
                    }
                } catch (err) {
                    console.warn('[Mic] Onend failed', err);
                }
            };

            micBtn.addEventListener('click', () => {
                try {
                    if (isListening) {
                        recognition.stop();
                    } else {
                        inputField.value = '';
                        recognition.start();
                    }
                } catch (err) {
                    console.warn('[Mic] Click failed', err);
                }
            });
        } catch (err) {
            console.warn('[Mic] Init failed', err);
            if (micBtn) {
                micBtn.style.opacity = '0.5';
                micBtn.style.cursor = 'not-allowed';
                micBtn.title = 'Speech Recognition not supported';
            }
        }
    } else if (micBtn) {
        micBtn.style.opacity = '0.5';
        micBtn.style.cursor = 'not-allowed';
        micBtn.title = 'Speech Recognition not supported';
    }

    // --- 5. Voice Output (Speaker) ---
    const speakerBtn = document.getElementById('speaker-btn');
    const speakingIndicator = document.getElementById('speaking-indicator');

    let isSpeaking = false;
    let speakingEnabled = false;

    const stopSpeaking = () => {
        try {
            if (window.speechSynthesis) {
                window.speechSynthesis.cancel();
            }
            isSpeaking = false;
            if (speakerBtn) speakerBtn.classList.remove('active');
            if (speakingIndicator) speakingIndicator.classList.remove('active');
        } catch (err) {
            console.warn('[Speaker] Stop failed', err);
        }
    };

    const speak = (text) => {
        try {
            if (!speakingEnabled || !window.speechSynthesis) return;

            stopSpeaking();

            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 0.9;
            utterance.pitch = 1;
            utterance.volume = 1;

            utterance.onstart = () => {
                try {
                    isSpeaking = true;
                    if (speakerBtn) speakerBtn.classList.add('active');
                    if (speakingIndicator) speakingIndicator.classList.add('active');
                } catch (err) {
                    console.warn('[Speaker] Onstart failed', err);
                }
            };

            utterance.onend = () => {
                try {
                    isSpeaking = false;
                    if (speakerBtn) speakerBtn.classList.remove('active');
                    if (speakingIndicator) speakingIndicator.classList.remove('active');
                } catch (err) {
                    console.warn('[Speaker] Onend failed', err);
                }
            };

            utterance.onerror = (event) => {
                console.warn('[Speaker] Error:', event.error);
            };

            window.speechSynthesis.speak(utterance);
        } catch (err) {
            console.warn('[Speaker] Speak failed', err);
        }
    };

    if (speakerBtn) {
        try {
            speakerBtn.addEventListener('click', () => {
                try {
                    speakingEnabled = !speakingEnabled;
                    if (speakingEnabled) {
                        speakerBtn.classList.add('active');
                        speak('Voice output activated.');
                    } else {
                        stopSpeaking();
                    }
                } catch (err) {
                    console.warn('[Speaker] Click failed', err);
                }
            });
        } catch (err) {
            console.warn('[Speaker] Listener setup failed', err);
        }
    }

    if (!window.speechSynthesis) {
        if (speakerBtn) {
            speakerBtn.style.opacity = '0.5';
            speakerBtn.style.cursor = 'not-allowed';
            speakerBtn.title = 'Speech Synthesis not supported';
        }
    }

    // --- 6. File & Image Upload ---
    const fileBtn = document.getElementById('file-btn');
    const fileInput = document.getElementById('file-input');
    const filePreview = document.getElementById('file-preview');
    let selectedFiles = [];

    if (fileBtn) {
        try {
            fileBtn.addEventListener('click', () => {
                try {
                    if (fileInput) fileInput.click();
                } catch (err) {
                    console.warn('[File] Btn click failed', err);
                }
            });
        } catch (err) {
            console.warn('[File] Btn listener setup failed', err);
        }
    }

    if (fileInput) {
        try {
            fileInput.addEventListener('change', (e) => {
                try {
                    const file = e.target.files ? e.target.files[0] : null;
                    if (file) {
                        selectedFiles = [file];
                        displayFilePreview();
                    }
                } catch (err) {
                    console.warn('[File] Input change failed', err);
                }
            });
        } catch (err) {
            console.warn('[File] Input listener setup failed', err);
        }
    }

    function displayFilePreview() {
        try {
            if (!filePreview) {
                console.warn('[File] Preview element missing');
                return;
            }

            filePreview.innerHTML = '';
            filePreview.classList.add('active');

            selectedFiles.forEach((file, index) => {
                try {
                    const isImage = file.type && file.type.startsWith('image/');
                    const previewItem = document.createElement('div');
                    previewItem.className = 'file-preview-item';

                    if (isImage) {
                        try {
                            const reader = new FileReader();
                            reader.onload = (e) => {
                                try {
                                    const img = document.createElement('img');
                                    if (e.target && e.target.result) {
                                        img.src = e.target.result;
                                        if (filePreview) {
                                            filePreview.insertBefore(img, previewItem);
                                        }
                                    }
                                } catch (err) {
                                    console.warn('[File] Image insert failed', err);
                                }
                            };
                            reader.onerror = (err) => {
                                console.warn('[File] Reader error', err);
                            };
                            reader.readAsDataURL(file);
                        } catch (err) {
                            console.warn('[File] Image preview failed', err);
                        }
                    }

                    const nameSpan = document.createElement('span');
                    nameSpan.textContent = `📄 ${file.name}`;
                    previewItem.appendChild(nameSpan);

                    const removeBtn = document.createElement('span');
                    removeBtn.className = 'remove-file';
                    removeBtn.textContent = '✕';
                    removeBtn.addEventListener('click', () => {
                        try {
                            selectedFiles.splice(index, 1);
                            if (selectedFiles.length === 0) {
                                if (filePreview) {
                                    filePreview.classList.remove('active');
                                }
                            } else {
                                displayFilePreview();
                            }
                        } catch (err) {
                            console.warn('[File] Remove failed', err);
                        }
                    });
                    previewItem.appendChild(removeBtn);

                    if (filePreview) {
                        filePreview.appendChild(previewItem);
                    }
                } catch (err) {
                    console.warn('[File] Preview item setup failed', err);
                }
            });
        } catch (err) {
            console.warn('[File] Display preview failed', err);
        }
    }

    async function sendMessage() {
        try {
            console.log('[Send] Invoked');

            if (!inputField || !sendBtn || !chatHistory) {
                console.warn('[Send] Critical elements missing');
                return;
            }

            if (isProcessing) return;

            const text = inputField.value.trim();
            const hasFiles = selectedFiles.length > 0;

            if (!text && !hasFiles) return;

            isProcessing = true;
            sendBtn.disabled = true;
            sendBtn.textContent = 'SENDING...';

            // Build user message with optional files
            const userMsgDiv = document.createElement('div');
            userMsgDiv.className = 'msg user';

            if (hasFiles) {
                selectedFiles.forEach(file => {
                    try {
                        const isImage = file.type && file.type.startsWith('image/');
                        if (isImage) {
                            const reader = new FileReader();
                            reader.onload = (e) => {
                                try {
                                    if (!e.target || !e.target.result) return;

                                    const imgContainer = document.createElement('div');
                                    imgContainer.className = 'chat-image-container';

                                    const img = document.createElement('img');
                                    img.src = e.target.result;
                                    img.className = 'chat-image';
                                    img.alt = file.name;
                                    img.draggable = true;

                                    img.style.userSelect = 'auto';
                                    img.style.webkitUserSelect = 'auto';

                                    img.addEventListener('dragstart', async(dragEvent) => {
                                        try {
                                            const response = await fetch(img.src);
                                            const blob = await response.blob();
                                            dragEvent.dataTransfer.effectAllowed = 'copy';
                                            dragEvent.dataTransfer.setData('DownloadURL', `${blob.type}:${file.name}:${img.src}`);
                                            const dragImg = img.cloneNode();
                                            dragImg.style.opacity = '0.5';
                                            dragEvent.dataTransfer.setDragImage(dragImg, 0, 0);
                                        } catch (err) {
                                            console.warn('[Image] Drag setup failed', err);
                                        }
                                    });

                                    const copyBtn = document.createElement('button');
                                    copyBtn.className = 'copy-image-btn';
                                    copyBtn.textContent = 'Copy';
                                    copyBtn.title = 'Copy image to clipboard';

                                    copyBtn.addEventListener('click', async(evt) => {
                                        evt.stopPropagation();
                                        try {
                                            const response = await fetch(img.src);
                                            const blob = await response.blob();
                                            await navigator.clipboard.write([
                                                new ClipboardItem({
                                                    [blob.type]: blob
                                                })
                                            ]);
                                            copyBtn.textContent = '✓ Copied';
                                            setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1500);
                                        } catch (err) {
                                            console.warn('[Image] Copy failed', err);
                                            copyBtn.textContent = '✗ Failed';
                                            setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1500);
                                        }
                                    });

                                    imgContainer.appendChild(img);
                                    imgContainer.appendChild(copyBtn);
                                    userMsgDiv.appendChild(imgContainer);

                                    if (shouldAutoScroll()) {
                                        scrollToBottom();
                                    }
                                } catch (err) {
                                    console.warn('[Image] Load handler failed', err);
                                }
                            };
                            reader.onerror = (err) => {
                                console.warn('[File] Reader error', err);
                            };
                            reader.readAsDataURL(file);
                        } else {
                            try {
                                const fileLink = document.createElement('div');
                                fileLink.style.marginTop = '8px';
                                fileLink.style.padding = '8px';
                                fileLink.style.background = 'rgba(0, 229, 255, 0.1)';
                                fileLink.style.border = '1px solid #333';
                                fileLink.style.borderRadius = '2px';
                                fileLink.textContent = `📄 ${file.name}`;
                                userMsgDiv.appendChild(fileLink);
                            } catch (err) {
                                console.warn('[File] Link creation failed', err);
                            }
                        }
                    } catch (err) {
                        console.warn('[File] Processing failed', err);
                    }
                });
            }

            if (text) {
                try {
                    const contentDiv = document.createElement('div');
                    contentDiv.className = 'msg-content';
                    contentDiv.textContent = text;
                    userMsgDiv.appendChild(contentDiv);
                } catch (err) {
                    console.warn('[Send] Content div creation failed', err);
                }
            }

            if (chatHistory) {
                chatHistory.appendChild(userMsgDiv);
                if (shouldAutoScroll()) {
                    scrollToBottom();
                }
            }

            if (inputField) inputField.value = '';
            selectedFiles = [];
            if (filePreview) filePreview.classList.remove('active');
            if (fileInput) fileInput.value = '';

            const thinkingMsg = showThinking();

            try {
                const responseText = text ? await sendToOllama(text) : 'Files received.';
                removeThinking();
                addMessage(responseText, 'ai');
                if (speakingEnabled && window.speechSynthesis) {
                    speak(responseText);
                }
            } catch (error) {
                removeThinking();
                const errorMsg = error && error.message ? error.message : 'Failed to get response from AI';
                addMessage(`⚠ ERROR: ${errorMsg}`, 'ai');
                addSystemMessage('Check if backend server and Ollama are running');
            } finally {
                isProcessing = false;
                if (sendBtn) {
                    sendBtn.disabled = false;
                    sendBtn.textContent = 'SEND';
                }
            }
        } catch (err) {
            console.warn('[Send] Function failed', err);
            isProcessing = false;
            if (sendBtn) {
                sendBtn.disabled = false;
                sendBtn.textContent = 'SEND';
            }
        }
    }

    // Event listeners for sending messages
    if (sendBtn) {
        try {
            sendBtn.addEventListener('click', () => {
                try {
                    console.log('[Send] Button clicked');
                    sendMessage();
                } catch (err) {
                    console.warn('[SendBtn] Click failed', err);
                }
            });
        } catch (err) {
            console.warn('[SendBtn] Listener setup failed', err);
        }
    }

    if (inputField) {
        try {
            inputField.addEventListener('click', () => {
                try {
                    inputField.focus();
                    console.log('[Input] Click focus');
                } catch (err) {
                    console.warn('[Input] Click failed', err);
                }
            });
        } catch (err) {
            console.warn('[Input] Click listener setup failed', err);
        }

        try {
            inputField.addEventListener('input', () => {
                try {
                    console.log('[Input] Text changed', { length: inputField.value ? inputField.value.length : 0 });
                } catch (err) {
                    console.warn('[Input] Input listener failed', err);
                }
            });
        } catch (err) {
            console.warn('[Input] Input listener setup failed', err);
        }

        try {
            inputField.addEventListener('keydown', (e) => {
                try {
                    console.log('[Input] Keydown', { key: e.key, shift: e.shiftKey });
                    if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        sendMessage();
                    }

                    keyPressCount++;
                    evaluateAutoMode();
                } catch (err) {
                    console.warn('[Input] Keydown handler failed', err);
                }
            });
        } catch (err) {
            console.warn('[Input] Keydown listener setup failed', err);
        }
    } else {
        console.warn('[Init] Input field not found');
    }
});