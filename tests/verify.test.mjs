import assert from 'node:assert/strict';
import { test } from 'node:test';
import { normalizeCode, normalizeName } from '../api/_lib/normalize.js';
import { MAX_FAILURES, createVerifyHandler } from '../api/_lib/verify-handler.js';

const CERT = {
  codeDisplay: 'ASMO-2026-00123',
  fullName: 'Nguyễn Văn Đức',
  nameNormalized: 'Nguyen Van Duc',
  award: 'Huy chương Vàng',
  contest: 'ASMO 2026',
  issuedOn: '2026-06-01',
  revokedAt: null,
};

function setup({ cert = CERT, failures = 0 } = {}) {
  const logged = [];
  const handler = createVerifyHandler({
    findByCode: async (code) => (code === 'ASMO202600123' ? cert : null),
    countRecentFailures: async () => failures,
    logAttempt: async (a) => logged.push(a),
    hashIp: (ip) => `hash:${ip}`,
  });
  const call = async (body, method = 'POST') => {
    const res = {
      headers: {},
      setHeader(k, v) { this.headers[k] = v; },
      status(s) { this.statusCode = s; return this; },
      json(b) { this.body = b; return this; },
    };
    await handler({ method, body, headers: { 'x-forwarded-for': '1.2.3.4, 10.0.0.1' } }, res);
    return res;
  };
  return { call, logged };
}

test('normalizeCode ignores spaces and punctuation but keeps case', () => {
  assert.equal(normalizeCode(' ASMO-2026 / 00123 '), 'ASMO202600123');
  assert.equal(normalizeCode('asmo-2026-00123'), 'asmo202600123');
  assert.equal(normalizeCode('QĐ-12'), 'QD12');
  assert.equal(normalizeCode(undefined), '');
});

test('normalizeName ignores diacritics and extra spaces but keeps case', () => {
  assert.equal(normalizeName('  Nguyễn  Văn Đức '), 'Nguyen Van Duc');
  assert.equal(normalizeName('nguyễn văn đức'), 'nguyen van duc');
  assert.equal(normalizeName(42), '');
});

test('matching code and name returns the certificate', async () => {
  const { call, logged } = setup();
  const res = await call({ code: 'ASMO 2026 00123', name: 'Nguyen  Van Duc' });
  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, {
    valid: true,
    certificate: {
      code: 'ASMO-2026-00123',
      fullName: 'Nguyễn Văn Đức',
      award: 'Huy chương Vàng',
      contest: 'ASMO 2026',
      issuedOn: '2026-06-01',
    },
  });
  assert.deepEqual(logged, [{ ipHash: 'hash:1.2.3.4', code: 'ASMO202600123', matched: true }]);
});

test('wrong name and unknown code give the same answer', async () => {
  const { call, logged } = setup();
  const wrongName = await call({ code: 'ASMO-2026-00123', name: 'Trần Thị B' });
  const wrongCode = await call({ code: 'ASMO-2026-99999', name: 'Nguyễn Văn Đức' });
  assert.deepEqual(wrongName.body, { valid: false, reason: 'not_found' });
  assert.deepEqual(wrongCode.body, wrongName.body);
  assert.equal(wrongCode.statusCode, wrongName.statusCode);
  assert.deepEqual(logged.map((a) => a.matched), [false, false]);
});

test('wrong capitalization of the code or the name does not match', async () => {
  const { call } = setup();
  for (const body of [
    { code: 'asmo-2026-00123', name: 'Nguyễn Văn Đức' },
    { code: 'ASMO-2026-00123', name: 'nguyễn văn đức' },
    { code: 'ASMO-2026-00123', name: 'NGUYỄN VĂN ĐỨC' },
  ]) {
    const res = await call(body);
    assert.deepEqual(res.body, { valid: false, reason: 'not_found' });
  }
});

test('part of the name is not enough', async () => {
  const { call } = setup();
  const res = await call({ code: 'ASMO-2026-00123', name: 'Nguyễn Văn' });
  assert.deepEqual(res.body, { valid: false, reason: 'not_found' });
});

test('a revoked certificate is reported as revoked, without its details', async () => {
  const { call } = setup({ cert: { ...CERT, revokedAt: new Date() } });
  const res = await call({ code: 'ASMO-2026-00123', name: 'Nguyễn Văn Đức' });
  assert.deepEqual(res.body, { valid: false, reason: 'revoked' });
});

test('missing or malformed input is rejected before any lookup', async () => {
  const { call, logged } = setup();
  for (const body of [undefined, {}, { code: 'ASMO-2026-00123' }, { code: 'ab', name: 'Nguyễn Văn Đức' }, { code: 123, name: [] }, '{not json']) {
    const res = await call(body);
    assert.equal(res.statusCode, 400);
    assert.deepEqual(res.body, { error: 'invalid_input' });
  }
  assert.equal(logged.length, 0);
});

test('a JSON string body is accepted', async () => {
  const { call } = setup();
  const res = await call(JSON.stringify({ code: 'ASMO-2026-00123', name: 'Nguyễn Văn Đức' }));
  assert.equal(res.body.valid, true);
});

test('too many failed attempts blocks even a correct lookup', async () => {
  const { call, logged } = setup({ failures: MAX_FAILURES });
  const res = await call({ code: 'ASMO-2026-00123', name: 'Nguyễn Văn Đức' });
  assert.equal(res.statusCode, 429);
  assert.deepEqual(res.body, { error: 'too_many_attempts' });
  assert.equal(res.headers['Retry-After'], '600');
  assert.equal(logged.length, 0);
});

test('only POST is allowed', async () => {
  const { call } = setup();
  const res = await call(undefined, 'GET');
  assert.equal(res.statusCode, 405);
  assert.equal(res.headers.Allow, 'POST');
});
