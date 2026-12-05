import { createHmac } from 'node:crypto';
import pg from 'pg';

// One connection per function instance; instances are reused between requests.
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 1 });

export async function findByCode(code) {
  const { rows } = await pool.query(
    `select code_display   as "codeDisplay",
            full_name       as "fullName",
            name_normalized as "nameNormalized",
            award,
            contest,
            to_char(issued_on, 'YYYY-MM-DD') as "issuedOn",
            revoked_at      as "revokedAt"
       from certificates
      where code = $1`,
    [code],
  );
  return rows[0] ?? null;
}

export async function countRecentFailures(ipHash, windowMinutes) {
  const { rows } = await pool.query(
    `select count(*)::int as n
       from verify_attempts
      where ip_hash = $1
        and not matched
        and created_at > now() - make_interval(mins => $2)`,
    [ipHash, windowMinutes],
  );
  return rows[0].n;
}

export async function logAttempt({ ipHash, code, matched }) {
  await pool.query('insert into verify_attempts (ip_hash, code, matched) values ($1, $2, $3)', [
    ipHash,
    code,
    matched,
  ]);
}

// Raw IP addresses are never stored, only a keyed hash of them.
export function hashIp(ip) {
  return createHmac('sha256', process.env.IP_HASH_SALT ?? '').update(ip).digest('hex');
}
