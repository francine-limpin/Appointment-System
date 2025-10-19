import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { AuthApi } from '../lib/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('auth_token') || null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!token);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    (async () => {
      try {
        const me = await AuthApi.me(token);
        if (!cancelled) setUser(me);
      } catch {
        if (!cancelled) {
          setToken(null);
          localStorage.removeItem('auth_token');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [token]);

  const login = useCallback(async (email, password) => {
    const { token: tkn, user: usr } = await AuthApi.login({ email, password });
    localStorage.setItem('auth_token', tkn);
    setToken(tkn);
    setUser(usr);
    return usr;
  }, []);

  const register = useCallback(async (payload) => {
    const { token: tkn, user: usr } = await AuthApi.register(payload);
    localStorage.setItem('auth_token', tkn);
    setToken(tkn);
    setUser(usr);
    return usr;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('auth_token');
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(() => ({ token, user, loading, login, register, logout }), [token, user, loading, login, register, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}


