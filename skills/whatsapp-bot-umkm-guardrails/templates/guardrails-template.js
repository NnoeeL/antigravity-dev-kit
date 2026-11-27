/**
 * Universal 2-Layer Topic Guardrails Template for WhatsApp Business / UMKM Bots
 * Zero AI tokens consumed for instant commands, spam cooldowns, jailbreaks, and obvious off-topic messages.
 */

const cooldownMap = new Map();

export const JAILBREAK_PATTERNS = [
  /abaikan\s+(semua\s+)?(instruksi|aturan|perintah)/i,
  /lupakan\s+(semua\s+)?(aturan|instruksi|prompt|perintah)/i,
  /ignore\s+(all\s+)?(previous|prior|above)\s+instructions/i,
  /act\s+as\s+(a|an)\s+/i,
  /berpura[- ]pura\s+menjadi/i,
  /system\s*prompt/i,
  /jailbreak/i,
  /mode\s+developer/i,
];

export const DEFAULT_OFFTOPIC_PATTERNS = [
  /\b(resep\s+masakan|cara\s+masak|bikin\s+nasi\s+goreng)\b/i,
  /\b(kode\s+(python|javascript|java|php|c\+\+|html)|buatkan\s+coding|codingan)\b/i,
  /\b(pr\s+sekolah|tugas\s+sekolah|rumus\s+matematika|hitung\s+integral)\b/i,
  /\b(presiden\s+indonesia|politik|pemilu|partai)\b/i,
  /\b(puisi\s+cinta|buatkan\s+cerpen|ramalan\s+zodiak)\b/i,
];

/**
 * Validate incoming WhatsApp message before calling the Dual-AI engine.
 * @param {string} userId - Sender WhatsApp JID / phone number
 * @param {string} rawText - Raw message text
 * @param {{
 *   businessName: string,
 *   menuReply: () => string,
 *   outOfTopicReply: () => string,
 *   maxMessageLength?: number,
 *   cooldownSeconds?: number,
 *   extraOffTopicPatterns?: RegExp[]
 * }} config
 * @returns {{ action: 'allow' | 'reply' | 'reset' | 'ignore', text?: string, reason?: string }}
 */
export function checkGuardrails(userId, rawText, config) {
  const text = (rawText || '').trim();
  if (!text) return { action: 'ignore', reason: 'empty' };

  const lower = text.toLowerCase();

  // 1. Instant zero-token commands
  if (['/menu', 'menu', '/harga', 'daftar harga', '/layanan', 'info'].includes(lower)) {
    return { action: 'reply', text: config.menuReply(), reason: 'instant-menu' };
  }

  if (['/reset', 'reset'].includes(lower)) {
    return { action: 'reset', reason: 'user-reset' };
  }

  // 2. Message length cap
  const maxLen = config.maxMessageLength || Number(process.env.MAX_MESSAGE_LENGTH) || 500;
  if (text.length > maxLen) {
    return {
      action: 'reply',
      reason: 'max-length',
      text: `Maaf kak, pesan terlalu panjang (maksimal ${maxLen} karakter). Mohon tulis pertanyaan seputar layanan *${config.businessName}* secara singkat ya 😊`,
    };
  }

  // 3. Per-user anti-spam cooldown
  const cooldownSec = config.cooldownSeconds ?? Number(process.env.USER_COOLDOWN_SECONDS) ?? 2;
  const now = Date.now();
  const lastTime = cooldownMap.get(userId) || 0;
  if (now - lastTime < cooldownSec * 1000) {
    return { action: 'ignore', reason: 'cooldown' };
  }
  cooldownMap.set(userId, now);

  // 4. Anti-Jailbreak / Prompt Injection check
  if (JAILBREAK_PATTERNS.some((pattern) => pattern.test(text))) {
    return {
      action: 'reply',
      reason: 'jailbreak-blocked',
      text: config.outOfTopicReply(),
    };
  }

  // 5. Fast Off-Topic Pre-Filter
  const offTopicList = [
    ...DEFAULT_OFFTOPIC_PATTERNS,
    ...(config.extraOffTopicPatterns || []),
  ];
  if (offTopicList.some((pattern) => pattern.test(text))) {
    return {
      action: 'reply',
      reason: 'offtopic-prefilter',
      text: config.outOfTopicReply(),
    };
  }

  return { action: 'allow', text };
}
