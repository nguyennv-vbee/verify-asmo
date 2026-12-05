// DEMO DATA ONLY. There is no backend yet: lookups run in the browser against this list.
// When the real API exists, replace the body of verifyCertificate() with a request to it
// and delete DEMO_CERTIFICATES; the return shape below is what the pages expect.

export const DEMO_CERTIFICATES = [
  {
    code: 'ASMO-2026-00123',
    fullName: 'Nguyễn Văn Đức',
    award: 'Huy chương Vàng',
    contest: 'ASMO 2026 · Toán lớp 5',
    issuedOn: '2026-06-01',
  },
  {
    code: 'ASMO-2026-00456',
    fullName: 'Trần Thị Mai Anh',
    award: 'Huy chương Bạc',
    contest: 'ASMO 2026 · Khoa học lớp 7',
    issuedOn: '2026-06-01',
  },
  {
    code: 'ASMO-2025-00789',
    fullName: 'Lê Hoàng Minh',
    award: 'Huy chương Đồng',
    contest: 'ASMO 2025 · Toán lớp 9',
    issuedOn: '2025-06-07',
    revoked: true,
  },
];

const DEMO_DELAY_MS = 600;

// Matching is exact: capitalization, Vietnamese diacritics, spaces and dashes all count.
// Only spaces around the text and the way diacritics are encoded are ignored.
const clean = (s) => String(s ?? '').normalize('NFC').trim();

/**
 * @returns {Promise<
 *   | { valid: true, certificate: { code, fullName, award, contest, issuedOn } }
 *   | { valid: false, reason: 'not_found' | 'revoked' }
 * >}
 */
export async function verifyCertificate({ code, name }) {
  await new Promise((resolve) => setTimeout(resolve, DEMO_DELAY_MS));

  const cert = DEMO_CERTIFICATES.find((c) => c.code === clean(code));
  if (!cert || cert.fullName !== clean(name)) return { valid: false, reason: 'not_found' };
  if (cert.revoked) return { valid: false, reason: 'revoked' };

  const { code: printedCode, fullName, award, contest, issuedOn } = cert;
  return { valid: true, certificate: { code: printedCode, fullName, award, contest, issuedOn } };
}
