/**
 * Drop-in Dual AI Service (Node.js ES Module)
 * Primary  : Groq (llama-3.1-8b-instant / llama-3.3-70b-versatile)
 * Fallback : Google Gemini (gemini-2.5-flash)
 * Dependencies: npm.cmd install groq-sdk @google/genai dotenv
 */
import Groq from 'groq-sdk';
import { GoogleGenAI } from '@google/genai';

const DEFAULT_GROQ_MODEL = 'llama-3.1-8b-instant';
const DEFAULT_GEMINI_MODEL = 'gemini-2.5-flash';

export function withTimeout(promise, ms, label = 'AI Request') {
  let timer;
  const timeoutPromise = new Promise((_, reject) => {
    timer = setTimeout(() => {
      reject(new Error(`${label} timeout after ${ms}ms`));
    }, ms);
  });
  return Promise.race([promise, timeoutPromise]).finally(() => clearTimeout(timer));
}

export function isValidApiKey(key) {
  if (!key || typeof key !== 'string') return false;
  const trimmed = key.trim();
  return (
    trimmed.length > 12 &&
    !trimmed.includes('isi_api_key') &&
    !trimmed.includes('your_api_key') &&
    !trimmed.includes('your-api-key') &&
    !trimmed.includes('your_groq') &&
    !trimmed.includes('your_gemini')
  );
}

export class DualAIService {
  /**
   * @param {{
   *   groqKey?: string,
   *   geminiKey?: string,
   *   groqModel?: string,
   *   geminiModel?: string,
   *   timeoutMs?: number,
   *   systemPrompt?: string,
   *   temperature?: number,
   *   maxTokens?: number,
   *   offlineFallback?: (userMessage: string) => string
   * }} [options]
   */
  constructor(options = {}) {
    this.groqKey = options.groqKey ?? process.env.GROQ_API_KEY;
    this.geminiKey = options.geminiKey ?? process.env.GEMINI_API_KEY;
    this.groqModel = options.groqModel || process.env.GROQ_MODEL || DEFAULT_GROQ_MODEL;
    this.geminiModel = options.geminiModel || process.env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL;
    this.timeoutMs = Number(options.timeoutMs || process.env.AI_TIMEOUT_MS) || 8000;
    this.systemPrompt = options.systemPrompt || '';
    this.temperature = options.temperature ?? 0.2;
    this.maxTokens = options.maxTokens ?? 512;
    this.offlineFallback = options.offlineFallback || null;

    this.groqClient = isValidApiKey(this.groqKey) ? new Groq({ apiKey: this.groqKey }) : null;
    this.geminiClient = isValidApiKey(this.geminiKey)
      ? new GoogleGenAI({ apiKey: this.geminiKey })
      : null;
  }

  getStatus() {
    return {
      groqReady: Boolean(this.groqClient),
      groqModel: this.groqModel,
      geminiReady: Boolean(this.geminiClient),
      geminiModel: this.geminiModel,
      timeoutMs: this.timeoutMs,
    };
  }

  async askGroq(userMessage, history = []) {
    if (!this.groqClient) throw new Error('GROQ_API_KEY is not configured');

    const messages = [
      ...(this.systemPrompt ? [{ role: 'system', content: this.systemPrompt }] : []),
      ...history,
      { role: 'user', content: userMessage },
    ];

    const completion = await withTimeout(
      this.groqClient.chat.completions.create({
        model: this.groqModel,
        messages,
        temperature: this.temperature,
        max_tokens: this.maxTokens,
      }),
      this.timeoutMs,
      'Groq'
    );

    const text = completion.choices?.[0]?.message?.content?.trim();
    if (!text) throw new Error('Empty response from Groq');
    return text;
  }

  async askGemini(userMessage, history = []) {
    if (!this.geminiClient) throw new Error('GEMINI_API_KEY is not configured');

    const contents = [
      ...history.map((msg) => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }],
      })),
      { role: 'user', parts: [{ text: userMessage }] },
    ];

    const response = await withTimeout(
      this.geminiClient.models.generateContent({
        model: this.geminiModel,
        contents,
        config: {
          systemInstruction: this.systemPrompt || undefined,
          temperature: this.temperature,
          maxOutputTokens: this.maxTokens,
        },
      }),
      this.timeoutMs,
      'Gemini'
    );

    const text = response.text?.trim();
    if (!text) throw new Error('Empty response from Gemini');
    return text;
  }

  /**
   * Generates a reply using Groq first, then automatically falls back to Gemini.
   * @param {string} userMessage
   * @param {Array<{role: 'user'|'assistant', content: string}>} [history]
   */
  async generateReply(userMessage, history = []) {
    const start = Date.now();
    const errors = [];

    if (this.groqClient) {
      try {
        const reply = await this.askGroq(userMessage, history);
        return {
          reply,
          provider: 'groq',
          model: this.groqModel,
          latencyMs: Date.now() - start,
          fallbackUsed: false,
        };
      } catch (err) {
        errors.push(`Groq: ${err.message}`);
        console.warn(`[DualAI] Groq failed (${err.message}), switching to Gemini fallback...`);
      }
    }

    if (this.geminiClient) {
      try {
        const reply = await this.askGemini(userMessage, history);
        return {
          reply,
          provider: 'gemini',
          model: this.geminiModel,
          latencyMs: Date.now() - start,
          fallbackUsed: Boolean(this.groqClient),
        };
      } catch (err) {
        errors.push(`Gemini: ${err.message}`);
        console.error(`[DualAI] Gemini fallback also failed: ${err.message}`);
      }
    }

    if (typeof this.offlineFallback === 'function') {
      return {
        reply: this.offlineFallback(userMessage),
        provider: 'rule-based-fallback',
        model: 'offline',
        latencyMs: Date.now() - start,
        fallbackUsed: true,
        error: errors.join(' | '),
      };
    }

    throw new Error(`All AI providers failed (${errors.join(' | ') || 'No API keys configured'})`);
  }
}
