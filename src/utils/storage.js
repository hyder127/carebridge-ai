import {
  validateSession,
  validateChatHistory,
  validateDocumentId,
} from './validation';

const STORAGE_KEYS = {
  SESSION: 'carebridge_session',
  SELECTED_DOCUMENT_ID: 'carebridge_selected_document_id',
  CHAT_HISTORY: 'carebridge_chat_history',
};

function safeParse(json, fallback) {
  if (json === null) return fallback;
  try {
    return JSON.parse(json);
  } catch {
    return fallback;
  }
}

export function loadSession() {
  try {
    const raw = safeParse(localStorage.getItem(STORAGE_KEYS.SESSION), null);
    return validateSession(raw);
  } catch {
    return null;
  }
}

export function saveSession(user) {
  try {
    const validated = validateSession(user);
    if (validated) {
      localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(validated));
    } else {
      localStorage.removeItem(STORAGE_KEYS.SESSION);
    }
  } catch {
    // localStorage unavailable or quota exceeded
  }
}

export function loadChatHistory() {
  try {
    const data = safeParse(localStorage.getItem(STORAGE_KEYS.CHAT_HISTORY), []);
    return validateChatHistory(data);
  } catch {
    return [];
  }
}

export function saveChatHistory(messages) {
  try {
    const validated = validateChatHistory(messages);
    localStorage.setItem(STORAGE_KEYS.CHAT_HISTORY, JSON.stringify(validated));
  } catch {
    // localStorage unavailable or quota exceeded
  }
}

export function loadSelectedDocumentId() {
  try {
    return validateDocumentId(localStorage.getItem(STORAGE_KEYS.SELECTED_DOCUMENT_ID));
  } catch {
    return null;
  }
}

export function saveSelectedDocumentId(id) {
  try {
    const validated = validateDocumentId(id);
    if (validated) {
      localStorage.setItem(STORAGE_KEYS.SELECTED_DOCUMENT_ID, validated);
    } else {
      localStorage.removeItem(STORAGE_KEYS.SELECTED_DOCUMENT_ID);
    }
  } catch {
    // localStorage unavailable or quota exceeded
  }
}

export function clearAppStorage() {
  try {
    Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
  } catch {
    // localStorage unavailable
  }
}
