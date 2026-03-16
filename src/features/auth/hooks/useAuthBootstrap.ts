import { useEffect, useRef } from 'react';

import getErrorMessage from '../../../utils/getErrorMessage';
import { authService } from '../services/authService';
import { useAuthStore } from '../store/authStore';

export default function useAuthBootstrap() {
  const bootstrapped = useAuthStore((state) => state.bootstrapped);
  const token = useAuthStore((state) => state.token);
  const hydrate = useAuthStore((state) => state.hydrate);
  const setAuth = useAuthStore((state) => state.setAuth);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const setError = useAuthStore((state) => state.setError);
  const setStatus = useAuthStore((state) => state.setStatus);

  const didValidate = useRef(false);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (!bootstrapped || !token || didValidate.current) {
      return;
    }

    didValidate.current = true;
    const validate = async () => {
      setStatus('loading');
      setError(null);
      try {
        const user = await authService.me();
        setAuth(token, user);
      } catch (error) {
        setError(getErrorMessage(error));
        clearAuth();
      } finally {
        setStatus('idle');
      }
    };

    validate();
  }, [bootstrapped, token, setAuth, clearAuth, setError, setStatus]);
}
