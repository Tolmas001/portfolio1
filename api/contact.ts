/**
 * POST /api/contact — portfolio kontakt formasi.
 *
 * Xabarni tekshiradi va Telegram bot orqali egasiga yuboradi.
 * Kerakli muhit o'zgaruvchilari (Vercel → Settings → Environment Variables):
 *   TELEGRAM_BOT_TOKEN — @BotFather bergan token
 *   TELEGRAM_CHAT_ID   — xabar boradigan chat (shaxsiy chat id yoki guruh id)
 */

const MAX_BODY_BYTES = 10_000;
const MIN_FILL_MS = 2_500; // bundan tez to'ldirilgan forma — bot
const RATE_LIMIT = { max: 5, windowMs: 10 * 60_000 };
const TELEGRAM_TIMEOUT_MS = 8_000;

const LIMITS = {
  name: [2, 80],
  contact: [5, 120],
  service: [0, 80],
  message: [5, 3000],
} as const;

type Field = keyof typeof LIMITS;

export interface ContactData {
  name: string;
  contact: string;
  service: string;
  message: string;
}

export type ValidationResult =
  | { ok: true; data: ContactData; spam: boolean }
  | { ok: false; field: Field | 'body' };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Telefon (7–15 raqam) yoki email bo'lishi kerak */
export const isValidContact = (value: string): boolean => {
  if (EMAIL_RE.test(value)) return true;
  const digits = value.replace(/[\s()+-]/g, '');
  return /^\d{7,15}$/.test(digits);
};

const clean = (value: unknown): string =>
  typeof value === 'string'
    ? value
        // oxlint-disable-next-line no-control-regex -- boshqaruv belgilarini ataylab olib tashlaymiz
        .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '') // boshqaruv belgilari
        .trim()
    : '';

/** So'rov tanasini tekshiradi. Spam bo'lsa ok:true, spam:true qaytaradi (botga sezdirmaslik uchun). */
export const validate = (raw: unknown, now = Date.now()): ValidationResult => {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return { ok: false, field: 'body' };
  const body = raw as Record<string, unknown>;

  const data: ContactData = {
    name: clean(body.name),
    contact: clean(body.contact),
    service: clean(body.service),
    message: clean(body.message),
  };

  for (const field of Object.keys(LIMITS) as Field[]) {
    const [min, max] = LIMITS[field];
    const len = data[field].length;
    if (len < min || len > max) return { ok: false, field };
  }
  if (!isValidContact(data.contact)) return { ok: false, field: 'contact' };

  const honeypot = clean(body.website);
  const startedAt = typeof body.startedAt === 'number' ? body.startedAt : 0;
  const tooFast = startedAt > 0 && now - startedAt < MIN_FILL_MS;

  return { ok: true, data, spam: honeypot !== '' || tooFast };
};

/** Telegram HTML rejimi uchun xavfsiz matn */
export const escapeHtml = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const formatMessage = (data: ContactData, meta: { ip: string; date: Date }): string => {
  const time = meta.date.toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent', hour12: false });
  return [
    '<b>📩 Yangi so‘rov — portfolio</b>',
    '',
    `<b>Ism:</b> ${escapeHtml(data.name)}`,
    `<b>Aloqa:</b> ${escapeHtml(data.contact)}`,
    `<b>Xizmat:</b> ${escapeHtml(data.service || '—')}`,
    '',
    '<b>Xabar:</b>',
    escapeHtml(data.message),
    '',
    `<i>${escapeHtml(time)} · IP ${escapeHtml(meta.ip)}</i>`,
  ].join('\n');
};

/* ---------- Rate limit (har bir instansiya xotirasida, eng yaxshi harakat) ---------- */
const hits = new Map<string, number[]>();

export const isRateLimited = (ip: string, now = Date.now()): boolean => {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs);
  if (recent.length >= RATE_LIMIT.max) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5_000) hits.clear(); // xotira o'smasligi uchun
  return false;
};

/* ---------- HTTP ---------- */
const json = (status: number, body: Record<string, unknown>, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
  });

const clientIp = (request: Request): string =>
  request.headers.get('x-real-ip') ??
  request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
  'unknown';

/** Boshqa saytlardan yuborilgan so'rovlarni rad etish */
const isSameOrigin = (request: Request): boolean => {
  const origin = request.headers.get('origin');
  if (!origin) return true; // brauzer bo'lmagan mijozlar (rate limit ularni ham cheklaydi)
  try {
    return new URL(origin).host === (request.headers.get('x-forwarded-host') ?? request.headers.get('host'));
  } catch {
    return false;
  }
};

const sendToTelegram = async (text: string, token: string, chatId: string): Promise<boolean> => {
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true }),
      signal: AbortSignal.timeout(TELEGRAM_TIMEOUT_MS),
    });
    if (!res.ok) console.error('[contact] telegram error', res.status, await res.text());
    return res.ok;
  } catch (error) {
    console.error('[contact] telegram request failed', error);
    return false;
  }
};

export async function POST(request: Request): Promise<Response> {
  if (!isSameOrigin(request)) return json(403, { ok: false, error: 'forbidden' });

  if (!request.headers.get('content-type')?.includes('application/json')) {
    return json(415, { ok: false, error: 'unsupported_media_type' });
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json(413, { ok: false, error: 'too_large' });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: 'invalid', field: 'body' });
  }

  const ip = clientIp(request);
  if (isRateLimited(ip)) {
    return json(429, { ok: false, error: 'rate_limited' }, { 'retry-after': String(RATE_LIMIT.windowMs / 1000) });
  }

  const result = validate(body);
  if (!result.ok) return json(400, { ok: false, error: 'invalid', field: result.field });
  if (result.spam) return json(200, { ok: true }); // botga muvaffaqiyat ko'rsatamiz, lekin yubormaymiz

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error('[contact] TELEGRAM_BOT_TOKEN yoki TELEGRAM_CHAT_ID sozlanmagan');
    return json(503, { ok: false, error: 'not_configured' });
  }

  const delivered = await sendToTelegram(formatMessage(result.data, { ip, date: new Date() }), token, chatId);
  return delivered ? json(200, { ok: true }) : json(502, { ok: false, error: 'delivery_failed' });
}
