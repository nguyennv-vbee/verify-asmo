import { clean } from './normalize.js';

// A client that fails this many lookups inside the window is blocked until it ends.
// This is what stops someone from guessing codes or names in bulk.
export const MAX_FAILURES = 10;
export const WINDOW_MINUTES = 10;

const CODE_LENGTH = { min: 4, max: 40 };
const NAME_LENGTH = { min: 2, max: 100 };

const clientIp = (req) =>
  String(req.headers['x-forwarded-for'] ?? '').split(',')[0].trim() ||
  req.socket?.remoteAddress ||
  'unknown';

const readBody = (req) => {
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    return body && typeof body === 'object' ? body : {};
  } catch {
    return {};
  }
};

/**
 * POST /api/verify  { code, name }
 *
 * 200 { valid: true,  certificate: { code, fullName, award, contest, issuedOn } }
 * 200 { valid: false, reason: 'not_found' }   code or name not typed exactly as printed (never says which)
 * 200 { valid: false, reason: 'revoked' }     code + name match, but the certificate was withdrawn
 * 400 { error: 'invalid_input' }
 * 405 { error: 'method_not_allowed' }
 * 429 { error: 'too_many_attempts' }
 *
 * The data access functions are passed in so the handler can be tested without a database.
 */
export function createVerifyHandler({ findByCode, countRecentFailures, logAttempt, hashIp }) {
  return async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');

    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return res.status(405).json({ error: 'method_not_allowed' });
    }

    const body = readBody(req);
    const code = clean(body.code);
    const name = clean(body.name);
    const inRange = (s, { min, max }) => s.length >= min && s.length <= max;
    if (!inRange(code, CODE_LENGTH) || !inRange(name, NAME_LENGTH)) {
      return res.status(400).json({ error: 'invalid_input' });
    }

    const ipHash = hashIp(clientIp(req));
    if ((await countRecentFailures(ipHash, WINDOW_MINUTES)) >= MAX_FAILURES) {
      res.setHeader('Retry-After', String(WINDOW_MINUTES * 60));
      return res.status(429).json({ error: 'too_many_attempts' });
    }

    const cert = await findByCode(code);
    // Exact comparison: case, diacritics, spaces and punctuation all count.
    const matched = Boolean(cert) && cert.fullName === name;
    await logAttempt({ ipHash, code, matched });

    if (!matched) return res.status(200).json({ valid: false, reason: 'not_found' });
    if (cert.revokedAt) return res.status(200).json({ valid: false, reason: 'revoked' });

    return res.status(200).json({
      valid: true,
      certificate: {
        code: cert.code,
        fullName: cert.fullName,
        award: cert.award,
        contest: cert.contest,
        issuedOn: cert.issuedOn,
      },
    });
  };
}
