import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import {
  login as apiLogin,
  register as apiRegister,
  logout as apiLogout,
  getMe,
  setAccessToken,
} from '../api';
import type { User, LoginPayload, RegisterPayload } from '../api';

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

interface AuthContextValue extends AuthState {
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    loading: true,
    error: null,
  });

  // Check for existing session on mount
  useEffect(() => {
    const token = localStorage.getItem('tf_access_token');
    if (!token) {
      setState((s) => ({ ...s, loading: false }));
      return;
    }

    setAccessToken(token);
    getMe()
      .then((user) => setState({ user, loading: false, error: null }))
      .catch(() => {
        localStorage.removeItem('tf_access_token');
        localStorage.removeItem('tf_refresh_token');
        setAccessToken(null);
        setState({ user: null, loading: false, error: null });
      });
  }, []);

  const login = useCallback(async (payload: LoginPayload) => {
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const res = await apiLogin(payload);
      localStorage.setItem('tf_access_token', res.accessToken);
      localStorage.setItem('tf_refresh_token', res.refreshToken);
      setState({ user: res.user, loading: false, error: null });
    } catch (err: unknown) {
      const message =
        err && typeof err === 'object' && 'message' in err
          ? (err as { message: string }).message
          : 'Login failed';
      setState((s) => ({ ...s, loading: false, error: message }));
      throw err;
    }
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const res = await apiRegister(payload);
      localStorage.setItem('tf_access_token', res.accessToken);
      localStorage.setItem('tf_refresh_token', res.refreshToken);
      setState({ user: res.user, loading: false, error: null });
    } catch (err: unknown) {
      const message =
        err && typeof err === 'object' && 'message' in err
          ? (err as { message: string }).message
          : 'Registration failed';
      setState((s) => ({ ...s, loading: false, error: message }));
      throw err;
    }
  }, []);

  const logout = useCallback(async () => {
    await apiLogout();
    localStorage.removeItem('tf_access_token');
    localStorage.removeItem('tf_refresh_token');
    setState({ user: null, loading: false, error: null });
  }, []);

  const value = useMemo(
    () => ({ ...state, login, register, logout }),
    [state, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
