---
name: dual-ai-groq-gemini
description: >-
  Use this skill whenever building or integrating AI features in Node.js, TypeScript, Next.js,
  Vanilla JS, Python, or Laravel. Implements a production-ready multi-provider AI architecture:
  Groq (ultra-fast primary) with automatic failover to Google Gemini (fallback), OpenAI-compatible
  universal .env presets, BYOK localStorage support, and Rule-Based/Demo offline fallback.
---

# Dual-AI Engine (Groq Primary + Gemini Fallback + Rule-Based Mode)

This skill provides a battle-tested multi-provider AI architecture designed for **sub-second latency, 99.9% uptime on free/paid tiers, and 100% graceful offline fallback**.

## Bundled Drop-In Templates (`./templates/`)

Instead of writing boilerplate from scratch, copy or adapt the ready-to-run templates bundled with this skill:
- **Node.js / ES Modules**: [templates/DualAIService.js](./templates/DualAIService.js) (`groq-sdk` + `@google/genai` with timeout & auto-failover)
- **Python Universal & Failover Client**: [templates/dual_ai.py](./templates/dual_ai.py) (OpenAI-compatible Groq -> Gemini -> Ollama failover)

---

## Core Architecture Principles

1. **Primary Provider = Groq**
   - Default Chat / Bot Model: `llama-3.1-8b-instant` (~300–700ms latency).
   - Default Structured JSON / Reasoning Model: `llama-3.3-70b-versatile`.
2. **Automatic Failover Provider = Google Gemini**
   - Default Model: `gemini-2.5-flash` via `@google/genai` (or OpenAI-compatible endpoint `https://generativelanguage.googleapis.com/v1beta/openai/`).
   - Automatically takes over on HTTP 429 (rate limit), timeout, network error, or missing `GROQ_API_KEY`.
3. **Deterministic Rule-Based / Demo Fallback**
   - When building web apps or educational tools, always include a 3rd layer (`ruleBasedEngine` or `demoData`) so users without an API key can test the entire app flow with zero errors.
4. **Strict Per-Provider Timeout (`withTimeout`)**
   - Wrap every upstream call in `Promise.race` (default `8000ms` for chat, `25000ms` for long documents) so a hung connection immediately triggers the fallback provider.

---

## Standard `.env.example` Preset

Always generate a `.env.example` containing these universal presets:

```env
# ==============================================================================
# DUAL-AI CONFIGURATION (Groq Primary + Google Gemini Fallback)
# ==============================================================================
# 1. Groq (Primary - Ultra Fast): https://console.groq.com/keys
GROQ_API_KEY=gsk_your_groq_api_key_here
GROQ_MODEL=llama-3.1-8b-instant

# 2. Google Gemini (Auto-Fallback): https://aistudio.google.com/apikey
GEMINI_API_KEY=AIza_your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash

# Timeout in milliseconds before switching to fallback (default: 8000ms)
AI_TIMEOUT_MS=8000

# Optional Universal OpenAI-Compatible Endpoint (Groq / Gemini / OpenRouter / Ollama)
# LLM_BASE_URL=https://api.groq.com/openai/v1
# LLM_API_KEY=your_api_key_here
# LLM_MODEL=llama-3.3-70b-versatile
```

---

## BYOK (Bring Your Own Key) Pattern for Client/Web Apps

When building a web application where users can supply their own API keys:
1. Store the selected mode (`groq` | `gemini` | `rulebased`) and API key in browser `localStorage` — **never store user keys in a shared backend database**.
2. Provide a **"Clear API Key"** button and default to **Rule-Based / Demo Mode** when no key is set.
3. If using Next.js / server routes, pass the key via request header (`x-user-api-key`) purely as a stateless pass-through to the official provider SDK.
