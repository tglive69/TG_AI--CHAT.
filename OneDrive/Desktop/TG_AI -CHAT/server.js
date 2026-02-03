const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;
const OLLAMA_URL = 'http://127.0.0.1:11434';
const REQUEST_TIMEOUT = 120000; // 2 minutes for large responses

// Model mapping based on performance modes
const MODEL_MAP = {
    'auto': 'llama3:8b',
    'fast': 'phi3:mini',
    'clean': 'gemma:7b',
    'heavy': 'qwen2.5:14b',
    'all-rounder': 'llama3:8b'
};

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.static(__dirname));

// Request timeout middleware
app.use((req, res, next) => {
    res.setTimeout(REQUEST_TIMEOUT);
    next();
});

// Chat endpoint
app.post('/api/chat', async(req, res) => {
    const { message, mode, history } = req.body;

    if (!message || typeof message !== 'string' || message.trim() === '') {
        return res.status(400).json({
            success: false,
            error: 'Message is required and must not be empty'
        });
    }

    const model = MODEL_MAP[mode] || MODEL_MAP['auto'];

    try {
        // Validate Ollama connection first
        const healthCheck = await fetch(`${OLLAMA_URL}/api/tags`, {
            timeout: 5000
        }).catch(err => null);

        if (!healthCheck) {
            return res.status(503).json({
                success: false,
                error: 'Ollama server is not running. Start it with: ollama serve',
                details: `Cannot reach Ollama at ${OLLAMA_URL}`
            });
        }

        // Build messages array with history
        const messages = [
            ...(history || []).filter(msg => msg && msg.role && msg.content),
            { role: 'user', content: message.trim() }
        ];

        // Call Ollama API with extended timeout
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

        const response = await fetch(`${OLLAMA_URL}/api/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: model,
                messages: messages,
                stream: false,
                temperature: 0.7
            })
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
            const errorText = await response.text();
            console.error(`Ollama API error: ${response.status}`, errorText);

            if (response.status === 404) {
                return res.status(404).json({
                    success: false,
                    error: `Model "${model}" not found on Ollama`,
                    details: `Pull the model with: ollama pull ${model}`
                });
            }

            throw new Error(`Ollama error: ${response.status} - ${errorText}`);
        }

        const data = await response.json();

        if (!data.message || !data.message.content) {
            throw new Error('Invalid response from Ollama API');
        }

        res.json({
            success: true,
            response: data.message.content,
            model: model,
            updatedHistory: [...messages, { role: 'assistant', content: data.message.content }]
        });

    } catch (error) {
        console.error('Error calling Ollama:', error.message);

        let errorMessage = 'Failed to get response from AI';
        let statusCode = 500;

        if (error.name === 'AbortError') {
            errorMessage = 'Request timeout. Ollama is taking too long to respond.';
            statusCode = 504;
        } else if (error.message.includes('ECONNREFUSED')) {
            errorMessage = 'Cannot connect to Ollama. Make sure it\'s running at http://127.0.0.1:11434';
            statusCode = 503;
        } else if (error.message.includes('ENOTFOUND')) {
            errorMessage = 'Ollama server address not found. Check your Ollama installation.';
            statusCode = 503;
        }

        res.status(statusCode).json({
            success: false,
            error: errorMessage,
            details: error.message
        });
    }
});

// Health check endpoint
app.get('/api/health', async(req, res) => {
    try {
        const response = await fetch(`${OLLAMA_URL}/api/tags`, {
            timeout: 5000
        });

        if (response.ok) {
            const data = await response.json();
            const models = (data.models || []).map(m => m.name);

            res.json({
                status: 'ok',
                ollama: 'connected',
                models: models,
                url: OLLAMA_URL
            });
        } else {
            throw new Error('Ollama not responding');
        }
    } catch (error) {
        console.error('Health check failed:', error.message);

        res.status(503).json({
            status: 'error',
            ollama: 'disconnected',
            message: 'Ollama server is not running',
            url: OLLAMA_URL,
            details: error.message
        });
    }
});

// List available models
app.get('/api/models', async(req, res) => {
    try {
        const response = await fetch(`${OLLAMA_URL}/api/tags`, {
            timeout: 5000
        });

        if (response.ok) {
            const data = await response.json();
            res.json({
                success: true,
                models: data.models || []
            });
        } else {
            throw new Error('Failed to fetch models');
        }
    } catch (error) {
        res.status(503).json({
            success: false,
            error: 'Cannot fetch model list from Ollama'
        });
    }
});

app.listen(PORT, '127.0.0.1', () => {
    console.log(`\n╔════════════════════════════════════════════╗`);
    console.log(`║  Cyber Term v2.0 - Ollama Bridge Server   ║`);
    console.log(`╠════════════════════════════════════════════╣`);
    console.log(`║  Backend: http://127.0.0.1:${PORT}              ║`);
    console.log(`║  Ollama:  ${OLLAMA_URL}           ║`);
    console.log(`╠════════════════════════════════════════════╣`);
    console.log(`║  Open http://127.0.0.1:${PORT}/index.html in  ║`);
    console.log(`║  your browser to start chatting            ║`);
    console.log(`╚════════════════════════════════════════════╝\n`);
});