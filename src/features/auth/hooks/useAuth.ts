import { useCallback } from 'react';

import getErrorMessage from '../../../utils/getErrorMessage';
import { authService } from '../services/authService';
import { useAuthStore } from '../store/authStore';
import type { LoginPayload, RegisterPayload } from '../types';

export default function useAuth() {
  const {
    token,
    user,
    status,
    error,
    setAuth,
    clearAuth,
    setStatus,
    setError,
  } = useAuthStore();

  const login = useCallback(
    async (payload: LoginPayload) => {
      setStatus('loading');
      setError(null);
      try {
        const data = await authService.login(payload);
        setAuth(data.token, data.user);
      } catch (errorValue) {
        setStatus('error');
        setError(getErrorMessage(errorValue));
      }
    },
    [setAuth, setError, setStatus]
  );

  const register = useCallback(
    async (payload: RegisterPayload) => {
      setStatus('loading');
      setError(null);
      try {
        const data = await authService.register(payload);
        setAuth(data.token, data.user);
      } catch (errorValue) {
        setStatus('error');
        setError(getErrorMessage(errorValue));
      }
    },
    [setAuth, setError, setStatus]
  );

  const logout = useCallback(async () => {
    setStatus('loading');
    setError(null);
    try {
      await authService.logout();
    } catch (errorValue) {
      setError(getErrorMessage(errorValue));
    } finally {
      clearAuth();
    }
  }, [clearAuth, setError, setStatus]);

  return {
    token,
    user,
    status,
    error,
    isAuthenticated: Boolean(token),
    login,
    register,
    logout,
  };
}
