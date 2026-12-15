import React, { createContext, useContext, useEffect, useState } from 'react';
import authService from '../services/authService.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => authService.getStoredUser());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setUser(authService.getStoredUser());
  }, []);

  const login = async (credentials) => {
    setLoading(true);
    try {
      const { user: u } = await authService.login(credentials);
      setUser(u);
      return u;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (details) => {
    setLoading(true);
    try {
      const { user: u } = await authService.signup(details);
      setUser(u);
      return u;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
