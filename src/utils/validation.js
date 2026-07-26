import { ACCEPTED_EXTENSIONS } from './constants';
import { getFileExtension } from './formatters';

export const LIMITS = {
  EMAIL_MAX: 254,
  PASSWORD_MIN: 8,
  PASSWORD_MAX: 128,
  NAME_MAX: 100,
  CHAT_QUESTION_MAX: 500,
  CHAT_CONTENT_MAX: 4000,
  FILENAME_MAX: 255,
  FILE_MAX_BYTES: 10 * 1024 * 1024,
  SESSION_MAX_AGE_MS: 24 * 60 * 60 * 1000,
  DOCUMENT_ID_MAX: 64,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

export function isValidEmail(email) {
  return (
    typeof email === 'string' &&
    email.length <= LIMITS.EMAIL_MAX &&
    EMAIL_REGEX.test(email)
  );
}

export function validatePassword(password) {
  if (typeof password !== 'string' || password.length < LIMITS.PASSWORD_MIN) {
    return `Password must be at least ${LIMITS.PASSWORD_MIN} characters.`;
  }
  if (password.length > LIMITS.PASSWORD_MAX) {
    return `Password must be at most ${LIMITS.PASSWORD_MAX} characters.`;
  }
  return null;
}

export function validateChatQuestion(question) {
  if (typeof question !== 'string') return null;
  const trimmed = question.trim();
  if (!trimmed || trimmed.length > LIMITS.CHAT_QUESTION_MAX) return null;
  return trimmed;
}

export function validateUploadedFile(file) {
  if (!file || typeof file.size !== 'number') {
    return 'No file selected.';
  }
  if (file.size <= 0) {
    return 'The selected file is empty.';
  }
  if (file.size > LIMITS.FILE_MAX_BYTES) {
    return 'File must be smaller than 10 MB.';
  }

  const extension = getFileExtension(file.name);
  if (!ACCEPTED_EXTENSIONS.includes(extension)) {
    return 'Please upload a PDF or DOCX file.';
  }

  if (file.type && !ALLOWED_MIME_TYPES.has(file.type)) {
    return 'File type does not match an accepted format (PDF or DOCX).';
  }

  return null;
}

export function validateSession(data) {
  if (!data || typeof data !== 'object') return null;

  const email =
    typeof data.email === 'string' ? data.email.trim().toLowerCase() : '';
  const name = typeof data.name === 'string' ? data.name.trim() : '';
  const loginAt = data.loginAt;

  if (!isValidEmail(email)) return null;
  if (!name || name.length > LIMITS.NAME_MAX) return null;
  if (typeof loginAt !== 'number' || Number.isNaN(loginAt)) return null;
  if (Date.now() - loginAt > LIMITS.SESSION_MAX_AGE_MS) return null;

  return { email, name, loginAt };
}

export function validateCitation(citation) {
  if (!citation || typeof citation !== 'object') return null;

  const documentName =
    typeof citation.documentName === 'string'
      ? citation.documentName.trim().slice(0, LIMITS.FILENAME_MAX)
      : '';
  const page = citation.page;

  if (!documentName) return null;
  if (typeof page !== 'number' || !Number.isInteger(page) || page < 1) return null;

  return { documentName, page };
}

export function validateChatMessage(message) {
  if (!message || typeof message !== 'object') return null;
  if (message.role !== 'user' && message.role !== 'assistant') return null;

  const content =
    typeof message.content === 'string'
      ? message.content.trim().slice(0, LIMITS.CHAT_CONTENT_MAX)
      : '';
  if (!content) return null;

  const id =
    typeof message.id === 'string'
      ? message.id.slice(0, LIMITS.DOCUMENT_ID_MAX)
      : `msg-${Date.now()}`;
  const timestamp =
    typeof message.timestamp === 'string' ? message.timestamp : new Date().toISOString();

  const citation =
    message.role === 'assistant' && message.citation
      ? validateCitation(message.citation)
      : null;

  return {
    id,
    role: message.role,
    content,
    citation,
    timestamp,
  };
}

export function validateChatHistory(messages) {
  if (!Array.isArray(messages)) return [];
  return messages
    .map(validateChatMessage)
    .filter(Boolean)
    .slice(-100);
}

export function validateDocumentId(id) {
  if (typeof id !== 'string') return null;
  const trimmed = id.trim();
  if (!trimmed || trimmed.length > LIMITS.DOCUMENT_ID_MAX) return null;
  if (!/^[\w-]+$/.test(trimmed)) return null;
  return trimmed;
}
