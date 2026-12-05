import assert from 'node:assert/strict';
import { test } from 'node:test';
import { clean } from '../api/_lib/normalize.js';
import { MAX_FAILURES, createVerifyHandler } from '../api/_lib/verify-handler.js';

const CODE = 'ASMO-2026-00123';
const NAME = 'Nguyễn Văn Đức';
const CERT = {
  code: CODE,
  fullName: NAME,
  award: 'Huy chương Vàng',
  contest: 'ASMO 2026',
  issuedOn: '2026-06-01',
  revokedAt: null,
};

function setup({ cert = CERT, failures = 0 } = {}) {
  const logged = [];
  const handler = createVerifyHandler({
    findByCode: async (code) => (code === CODE ? cert : null),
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

const NOT_FOUND = { valid: false, reason: 'not_found' };

test('clean only trims the ends and unifies how diacritics are encoded', () => {
  assert.equal(clean('  Nguyễn Văn Đức \n'), NAME);
  assert.equal(clean(NAME.normalize('NFD')), NAME);
  assert.equal(clean('Nguyễn  Văn Đức'), 'Nguyễn  Văn Đức');
  assert.equal(clean('asmo-2026'), 'asmo-2026');
  assert.equal(clean(42), '');
});

test('code and name typed exactly as printed return the certificate', async () => {
  const { call, logged } = setup();
  const res = await call({ code: CODE, name: NAME });
  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, {
    valid: true,
    certificate: {
      code: CODE,
      fullName: NAME,
      award: 'Huy chương Vàng',
      contest: 'ASMO 2026',
      issuedOn: '2026-06-01',
    },
  });
  assert.deepEqual(logged, [{ ipHash: 'hash:1.2.3.4', code: CODE, matched: true }]);
});

test('spaces around the input and decomposed diacritics still match', async () => {
  const { call } = setup();
  const res = await call({ code: ` ${CODE} `, name: ` ${NAME.normalize('NFD')} ` });
  assert.equal(res.body.valid, true);
});

test('any visible difference in the code does not match', async () => {
  const { call } = setup();
  for (const code of ['asmo-2026-00123', 'ASMO 2026 00123', 'ASMO202600123', 'ASMO-2026-0123', 'ASMO-2026 -00123']) {
    const res = await call({ code, name: NAME });
    assert.deepEqual(res.body, NOT_FOUND, code);
  }
});

test('any visible difference in the name does not match', async () => {
  const { call } = setup();
  for (const name of ['Nguyen Van Duc', 'nguyễn văn đức', 'NGUYỄN VĂN ĐỨC', 'Nguyễn  Văn Đức', 'Nguyễn Văn', 'Nguyễn Văn Đưc', 'Trần Thị B']) {
    const res = await call({ code: CODE, name });
    assert.deepEqual(res.body, NOT_FOUND, name);
  }
});

test('wrong name and unknown code give the same answer', async () => {
  const { call, logged } = setup();
  const wrongName = await call({ code: CODE, name: 'Trần Thị B' });
  const wrongCode = await call({ code: 'ASMO-2026-99999', name: NAME });
  assert.deepEqual(wrongName.body, NOT_FOUND);
  assert.deepEqual(wrongCode.body, wrongName.body);
  assert.equal(wrongCode.statusCode, wrongName.statusCode);
  assert.deepEqual(logged.map((a) => a.matched), [false, false]);
});

test('a revoked certificate is reported as revoked, without its details', async () => {
  const { call } = setup({ cert: { ...CERT, revokedAt: new Date() } });
  const res = await call({ code: CODE, name: NAME });
  assert.deepEqual(res.body, { valid: false, reason: 'revoked' });
});

test('missing or malformed input is rejected before any lookup', async () => {
  const { call, logged } = setup();
  for (const body of [undefined, {}, { code: CODE }, { code: 'ab', name: NAME }, { code: '    ', name: NAME }, { code: 123, name: [] }, '{not json']) {
    const res = await call(body);
    assert.equal(res.statusCode, 400);
    assert.deepEqual(res.body, { error: 'invalid_input' });
  }
  assert.equal(logged.length, 0);
});

test('a JSON string body is accepted', async () => {
  const { call } = setup();
  const res = await call(JSON.stringify({ code: CODE, name: NAME }));
  assert.equal(res.body.valid, true);
});

test('too many failed attempts blocks even a correct lookup', async () => {
  const { call, logged } = setup({ failures: MAX_FAILURES });
  const res = await call({ code: CODE, name: NAME });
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
