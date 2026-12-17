/**
 * Sanitize HTML with DOMPurify.
 *
 * Used to clean TipTap output before storing it in `textContent` and before
 * rendering it on the learner page, preventing XSS from user-supplied markup.
 */

import DOMPurify from "dompurify";

const purify = DOMPurify;

export function sanitizeHtml(html: string): string {
  return purify.sanitize(html);
}

export function isEmptyHtml(html: string | undefined | null): boolean {
  if (!html) return true;
  const stripped = purify.sanitize(html, { USE_PROFILES: { html: false } });
  return /^\s*(<p><br\s?\/?><\/p>)?\s*$/.test(html);
}
