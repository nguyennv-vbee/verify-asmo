// Shared by the API and the import script, so that what is stored and what is
// looked up are normalized the same way.

// NFD splits "ế" into "e" + marks; "đ" has no decomposition and is mapped by hand.
const stripDiacritics = (s) =>
  s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D');

// Upper/lower case is kept on purpose: the code and the name must be typed with
// the same capitalization as printed on the certificate.

/** "ASMO-2026 / 00123" → "ASMO202600123" (case kept). Returns '' when the input is not a string. */
export function normalizeCode(input) {
  if (typeof input !== 'string') return '';
  return stripDiacritics(input).replace(/[^A-Za-z0-9]/g, '');
}

/** "  Nguyễn  Văn Đức " → "Nguyen Van Duc" (case kept). Returns '' when the input is not a string. */
export function normalizeName(input) {
  if (typeof input !== 'string') return '';
  return stripDiacritics(input)
    .replace(/[^A-Za-z ]+/g, ' ')
    .trim()
    .replace(/ +/g, ' ');
}
