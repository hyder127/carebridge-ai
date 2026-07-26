import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import * as authService from '../services/authService';
import { loadSession, saveSession, clearAppStorage } from '../utils/storage';
import { validateSession } from '../utils/validation';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadSession());
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    saveSession(user);
  }, [user]);

  const login = useCallback(async (email, password) => {
    setIsLoading(true);
    setAuthError(null);
    try {
      const result = await authService.signIn(email, password);
      const validatedUser = validateSession(result.user);
      if (!validatedUser) {
        throw new Error('Invalid session data received.');
      }
      setUser(validatedUser);
      return result;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Sign in failed.';
      setAuthError(message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setIsLoading(true);
    setAuthError(null);
    try {
      await authService.signOut();
      setUser(null);
      clearAppStorage();
    } catch (error) {
      setAuthError('Unable to sign out. Please try again.');
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const value = {
    user,
    isAuthenticated: !!validateSession(user),
    isLoading,
    authError,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return context;
}
