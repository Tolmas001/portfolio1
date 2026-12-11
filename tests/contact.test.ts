import { test } from 'node:test';
import assert from 'node:assert/strict';
import { POST, escapeHtml, formatMessage, isRateLimited, isValidContact, validate } from '../api/contact.ts';

const valid = { name: 'Ali Valiyev', contact: '+998 90 123 45 67', service: 'Google Ads', message: 'Salom, reklama kerak.' };

const req = (body: unknown, headers: Record<string, string> = {}) =>
  new Request('https://site.test/api/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/json', host: 'site.test', 'x-real-ip': headers.ip ?? '1.1.1.1', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });

test('telefon va email qabul qilinadi, noto‘g‘ri aloqa rad etiladi', () => {
  assert.ok(isValidContact('+998 (90) 123-45-67'));
  assert.ok(isValidContact('ali@example.com'));
  assert.ok(!isValidContact('salom'));
  assert.ok(!isValidContact('12345'));
});

test('to‘g‘ri ma’lumot o‘tadi va tozalanadi', () => {
  const r = validate({ ...valid, name: '  Ali\u0007  ' });
  assert.equal(r.ok, true);
  if (r.ok) {
    assert.equal(r.data.name, 'Ali');
    assert.equal(r.spam, false);
  }
});

test('qisqa yoki noto‘g‘ri maydon aniq ko‘rsatiladi', () => {
  assert.deepEqual(validate({ ...valid, name: 'A' }), { ok: false, field: 'name' });
  assert.deepEqual(validate({ ...valid, contact: 'abc def' }), { ok: false, field: 'contact' });
  assert.deepEqual(validate({ ...valid, message: 'x'.repeat(3001) }), { ok: false, field: 'message' });
  assert.deepEqual(validate(null), { ok: false, field: 'body' });
  assert.deepEqual(validate([1]), { ok: false, field: 'body' });
});

test('honeypot yoki juda tez to‘ldirish spam deb belgilanadi', () => {
  const now = 1_000_000;
  const a = validate({ ...valid, website: 'http://spam' }, now);
  const b = validate({ ...valid, startedAt: now - 500 }, now);
  const c = validate({ ...valid, startedAt: now - 10_000 }, now);
  assert.ok(a.ok && a.spam);
  assert.ok(b.ok && b.spam);
  assert.ok(c.ok && !c.spam);
});

test('HTML escape va xabar formati', () => {
  assert.equal(escapeHtml('<b>&</b>'), '&lt;b&gt;&amp;&lt;/b&gt;');
  const text = formatMessage({ ...valid, message: '<script>' }, { ip: '1.2.3.4', date: new Date(0) });
  assert.ok(text.includes('&lt;script&gt;'));
  assert.ok(!text.includes('<script>'));
});

test('rate limit: oynada 5 tadan keyin bloklaydi', () => {
  const now = 5_000_000;
  for (let i = 0; i < 5; i++) assert.equal(isRateLimited('9.9.9.9', now + i), false);
  assert.equal(isRateLimited('9.9.9.9', now + 10), true);
  assert.equal(isRateLimited('9.9.9.9', now + 11 * 60_000), false);
});

test('POST: boshqa origin 403, JSON emas 415, buzuq JSON 400', async () => {
  assert.equal((await POST(req(valid, { origin: 'https://evil.test' }))).status, 403);
  assert.equal((await POST(new Request('https://site.test/api/contact', { method: 'POST', body: 'x' }))).status, 415);
  assert.equal((await POST(req('{bad', { ip: '2.2.2.2' }))).status, 400);
  assert.equal((await POST(req('x'.repeat(20_000), { ip: '2.2.2.3' }))).status, 413);
});

test('POST: sozlanmagan bo‘lsa 503, spam esa jim 200', async () => {
  delete process.env.TELEGRAM_BOT_TOKEN;
  delete process.env.TELEGRAM_CHAT_ID;
  assert.equal((await POST(req(valid, { ip: '3.3.3.3', origin: 'https://site.test' }))).status, 503);
  const spam = await POST(req({ ...valid, website: 'x' }, { ip: '3.3.3.4' }));
  assert.equal(spam.status, 200);
  assert.deepEqual(await spam.json(), { ok: true });
});

test('POST: Telegram’ga to‘g‘ri so‘rov yuboradi', async () => {
  process.env.TELEGRAM_BOT_TOKEN = 'TEST_TOKEN';
  process.env.TELEGRAM_CHAT_ID = '42';
  const original = globalThis.fetch;
  const calls: { url: string; body: Record<string, unknown> }[] = [];
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    calls.push({ url, body: JSON.parse(String(init.body)) });
    return new Response('{"ok":true}', { status: 200 });
  }) as typeof fetch;
  try {
    const res = await POST(req(valid, { ip: '4.4.4.4' }));
    assert.equal(res.status, 200);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, 'https://api.telegram.org/botTEST_TOKEN/sendMessage');
    assert.equal(calls[0].body.chat_id, '42');
    assert.equal(calls[0].body.parse_mode, 'HTML');

    globalThis.fetch = (async () => new Response('err', { status: 400 })) as unknown as typeof fetch;
    assert.equal((await POST(req(valid, { ip: '4.4.4.5' }))).status, 502);
  } finally {
    globalThis.fetch = original;
  }
});
