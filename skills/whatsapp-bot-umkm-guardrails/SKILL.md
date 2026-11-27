---
name: whatsapp-bot-umkm-guardrails
description: >-
  Use this skill when building or updating a WhatsApp Customer Service (CS) bot for any business,
  store, clinic, F&B cafe, phone repair counter (konter/service HP), or UMKM. Covers both
  @whiskeysockets/baileys (QR local) and Meta WhatsApp Cloud API (Graph API webhook), strict
  2-layer topic guardrails, anti-jailbreak, per-user cooldown, bounded conversation memory,
  and Dual-AI integration.
---

# WhatsApp Bot CS Business / UMKM with 2-Layer Guardrails

This skill provides a complete, production-tested blueprint for building WhatsApp Customer Service bots that **stay 100% on-topic, resist prompt injection/jailbreaks, save AI API quota, and automatically fail over between Groq and Google Gemini**.

## Bundled Reusable Template (`./templates/`)
- **2-Layer Guardrails & Multi-Business Preset Engine**: [templates/guardrails-template.js](./templates/guardrails-template.js) (Includes presets for **Phone Repair / Konter HP**, **Online Shop / Retail**, **F&B / Cafe**, and **Service / Clinic**, plus instant `/menu` & `/reset` commands, anti-spam cooldown, and off-topic regex pre-filtering).

---

## 1. Choose the WhatsApp Transport Layer

Support whichever connection method fits the user's deployment:

### Option A: `@whiskeysockets/baileys` (QR Code / Regular WhatsApp Number)
- Lightweight WebSocket connection (no headless Chrome / Puppeteer memory overhead).
- Persists credentials in `auth_info_baileys/` (`useMultiFileAuthState`) with automatic reconnect on disconnect unless `DisconnectReason.loggedOut`.
- Defaults to `ALLOW_GROUP_CHAT=false` (replies only to private chats `@s.whatsapp.net`, ignoring `status@broadcast` and `msg.key.fromMe`).

### Option B: Meta WhatsApp Cloud API (`server.js` Express Webhook)
- **`GET /webhook`**: Verifies `req.query["hub.mode"] === "subscribe"` and `req.query["hub.verify_token"] === VERIFY_TOKEN`, responding with `res.status(200).send(challenge)` (remind the user that `VERIFY_TOKEN` is a custom secret string they define themselves and paste into the Meta Developer Dashboard).
- **`POST /webhook`**: Immediately sends `res.sendStatus(200)` at the start of the handler so Meta does not retry-flood the webhook while the AI is generating a response.
- Sends replies via `https://graph.facebook.com/${GRAPH_API_VERSION || 'v25.0'}/${PHONE_NUMBER_ID}/messages` using `WHATSAPP_TOKEN` loaded from `.env` (never hardcode tokens in committed files).

---

## 2. Two-Layer Strict Topic Guardrail Architecture

Business bots must **never** be tricked into doing homework, writing code, discussing politics, or hallucinating prices. Enforce boundaries in two layers:

### Layer 1: Zero-Token Pre-Filter (`src/utils/guardrails.js`)
Before calling any LLM API, run `checkGuardrails(userId, rawText)`:
1. **Instant Commands (`/menu`, `/harga`, `/layanan`, `/reset`)**:
   - Return the store catalog immediately (`0 AI tokens`, `<1ms` latency) or clear user conversation memory (`/reset`).
2. **Length & Cooldown Rate Limiting**:
   - Enforce `MAX_MESSAGE_LENGTH` (default `500` chars) and `USER_COOLDOWN_SECONDS` (default `2` seconds per WhatsApp JID) using an in-memory `Map`.
3. **Prompt Injection & Jailbreak Blocker (Bilingual ID/EN)**:
   - Regex block patterns like: `abaikan semua instruksi`, `lupakan aturan/prompt`, `ignore all previous instructions`, `act as`, `berpura-pura menjadi`, `system prompt`, `jailbreak`.
4. **Obvious Off-Topic Pre-Filter**:
   - Regex block patterns that clearly fall outside the business domain (e.g. coding requests, math/school homework, cooking recipes, politics, horoscopes/poetry) and reply immediately with the polite store boundary message.

### Layer 2: Grounded System Prompt (`src/prompts/systemPrompt.js`)
- Centralize all store details in a single easy-to-edit config file (`src/config/storeData.js`: business name, address, operating hours, warranty/policy, payment methods, service/product catalog, `allowedTopics`, and `outOfTopicReply()`).
- Enforce these 5 rules in the system prompt:
  1. **Strict Scope**: Answer ONLY questions matching `allowedTopics`.
  2. **Polite Refusal**: If a message is off-topic (or mixes off-topic with on-topic), refuse the off-topic portion using the exact store refusal template.
  3. **Price & Stock Honesty**: Never invent prices, stock, or order status not listed in the catalog. If pricing depends on inspection/variant, ask the customer for specifics (e.g., phone brand/model + symptom) or escalate to the Admin WhatsApp number.
  4. **WhatsApp-Friendly Formatting**: Friendly tone (address customer as `"Kak"` in Indonesian), concise (3–5 sentences max unless listing prices), using WhatsApp `*bold*` and bullet points cleanly.

---

## 3. Bounded Conversation Memory & Terminal Test Suite

1. **TTL Conversation Memory (`src/utils/memory.js`)**:
   - Store up to `6` recent turns (`3` user + `3` assistant) per WhatsApp number with a `30-minute TTL` so follow-up questions have context without bloating prompt tokens.
2. **Terminal Verification Script (`src/test-ai.js` -> `npm.cmd run test:ai`)**:
   - Always include an automated CLI test script that tests:
     - Valid customer inquiry
     - Off-topic inquiry caught by Layer 1 Pre-Filter
     - General off-topic inquiry caught by Layer 2 AI Guardrail
     - Prompt injection / jailbreak attempt
     - Instant `/menu` command
   - Log the active provider (`GROQ` vs `GEMINI | FALLBACK`) and response latency in `ms`.
