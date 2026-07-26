/**
 * Simulated authentication service.
 * Will be replaced with FastAPI backend integration.
 *
 * Security: tokens must never be stored in localStorage.
 * Real auth will use httpOnly cookies via the backend.
 */

import { isValidEmail, validatePassword } from '../utils/validation';
import { sanitizeEmail, sanitizeText } from '../utils/sanitize';

const MOCK_USER = {
  name: 'Jane Patient',
};

export async function signIn(email, password) {
  await delay(800);

  const sanitizedEmail = sanitizeEmail(email);
  if (!isValidEmail(sanitizedEmail)) {
    throw new Error('Please enter a valid email address.');
  }

  const passwordError = validatePassword(password);
  if (passwordError) {
    throw new Error(passwordError);
  }

  return {
    user: {
      email: sanitizedEmail,
      name: sanitizeText(MOCK_USER.name, 100),
      loginAt: Date.now(),
    },
  };
}

export async function signOut() {
  await delay(300);
  return { success: true };
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
