/**
 * API configuration for future backend integration.
 * FastAPI + PostgreSQL + ChromaDB + OpenAI + AWS App Runner
 *
 * SECURITY: Never store API keys or JWT tokens in frontend code or localStorage.
 * Use VITE_* env vars only for non-secret public config (e.g. API base URL).
 * Secrets belong on the backend; auth tokens should use httpOnly cookies.
 */

import { API_BASE_URL } from '../utils/constants';

export const apiConfig = {
  baseUrl: API_BASE_URL,
  endpoints: {
    auth: {
      login: `${API_BASE_URL}/auth/login`,
      logout: `${API_BASE_URL}/auth/logout`,
      refresh: `${API_BASE_URL}/auth/refresh`,
    },
    documents: {
      list: `${API_BASE_URL}/documents`,
      upload: `${API_BASE_URL}/documents/upload`,
      detail: (id) => `${API_BASE_URL}/documents/${id}`,
      delete: (id) => `${API_BASE_URL}/documents/${id}`,
    },
    chat: {
      ask: `${API_BASE_URL}/chat/ask`,
      history: `${API_BASE_URL}/chat/history`,
    },
    health: `${API_BASE_URL}/health`,
  },
};

function isAllowedRequestUrl(url) {
  if (url.startsWith('/')) return true;
  try {
    const parsed = new URL(url, window.location.origin);
    return parsed.origin === window.location.origin;
  } catch {
    return false;
  }
}

export async function apiRequest(url, options = {}) {
  if (!isAllowedRequestUrl(url)) {
    throw new Error('Requests to external URLs are not permitted.');
  }

  const response = await fetch(url, {
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error('Request failed. Please try again.');
  }

  return response.json();
}
