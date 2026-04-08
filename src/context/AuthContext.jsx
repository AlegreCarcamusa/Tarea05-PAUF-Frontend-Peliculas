import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

const STORAGE_KEY = 'token';
const API_BASE = 'http://localhost:8080/api';

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(STORAGE_KEY));
  const [currentUser, setCurrentUser] = useState(null);

  const refreshCurrentUser = useCallback(async (authToken = token) => {
    if (!authToken) {
      setCurrentUser(null);
      return null;
    }

    try {
      const response = await fetch(`${API_BASE}/usuarios/me`, {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });

      if (!response.ok) {
        throw new Error('No se pudo cargar el usuario autenticado');
      }

      const userData = await response.json();
      setCurrentUser(userData);
      return userData;
    } catch {
      setCurrentUser(null);
      return null;
    }
  }, [token]);

  useEffect(() => {
    if (token) {
      localStorage.setItem(STORAGE_KEY, token);
    } else {
      localStorage.removeItem(STORAGE_KEY);
      setCurrentUser(null);
    }
  }, [token]);

  useEffect(() => {
    refreshCurrentUser();
  }, [refreshCurrentUser]);

  const login = useCallback((newToken) => {
    setToken(newToken);
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setCurrentUser(null);
  }, []);

  const isAuthenticated = Boolean(token);
  const getToken = useCallback(() => token, [token]);

  return (
    <AuthContext.Provider
      value={{ token, currentUser, isAuthenticated, login, logout, getToken, refreshCurrentUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
