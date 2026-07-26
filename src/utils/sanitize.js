import { LIMITS } from './validation';

/**
 * Strip control characters and enforce length limits on display text.
 */
export function sanitizeText(text, maxLength = LIMITS.CHAT_CONTENT_MAX) {
  if (typeof text !== 'string') return '';
  return text
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .trim()
    .slice(0, maxLength);
}

/**
 * Remove path segments and dangerous characters from filenames before display/storage.
 */
export function sanitizeFilename(name) {
  if (typeof name !== 'string') return 'document';
  const baseName = name.replace(/^.*[\\/]/, '').replace(/\0/g, '');
  const cleaned = sanitizeText(baseName, LIMITS.FILENAME_MAX);
  return cleaned || 'document';
}

export function sanitizeEmail(email) {
  return sanitizeText(email, LIMITS.EMAIL_MAX).toLowerCase();
}

/**
 * Neutralize common HTML/script patterns in user-provided strings (defense in depth;
 * React already escapes JSX, but this protects logs and future dangerouslySetInnerHTML use).
 */
export function stripHtmlLikeContent(text) {
  return sanitizeText(text).replace(/[<>]/g, '');
}
