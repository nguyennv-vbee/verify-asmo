// Shared by the API and the import script, so that what is stored and what is
// looked up are cleaned the same way.

/**
 * Matching is exact: capitalization, Vietnamese diacritics, spaces and
 * punctuation must all be typed as printed on the certificate.
 *
 * Only two invisible differences are removed:
 * - spaces before and after the text (keyboards and copy-paste add them);
 * - how the diacritics are encoded ("ế" as one character or as "e" + marks
 *   looks identical on screen, and depends on the device).
 *
 * Returns '' when the input is not a string.
 */
export function clean(input) {
  return typeof input === 'string' ? input.normalize('NFC').trim() : '';
}
