import React, { createContext, useContext, useEffect, useState } from 'react';
import { apiCall } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('drive-ease-token'));
  const [loading, setLoading] = useState(true);

  // Authenticate user on mount
  useEffect(() => {
    const authenticate = async () => {
      if (token) {
        try {
          const data = await apiCall('get', '/auth/profile');
          setUser(data.user);
        } catch (error) {
          console.error('Failed to restore session:', error);
          // Auto logout on invalid token
          logout();
        }
      }
      setLoading(false);
    };

    authenticate();
  }, [token]);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const data = await apiCall('post', '/auth/login', { email, password });
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('drive-ease-token', data.token);
      localStorage.setItem('drive-ease-user', JSON.stringify(data.user));
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: error.message || 'Login failed' };
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password) => {
    setLoading(true);
    try {
      const data = await apiCall('post', '/auth/register', { name, email, password });
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('drive-ease-token', data.token);
      localStorage.setItem('drive-ease-user', JSON.stringify(data.user));
      return { success: true };
    } catch (error) {
      console.error('Register error:', error);
      return { success: false, error: error.message || 'Registration failed' };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('drive-ease-token');
    localStorage.removeItem('drive-ease-user');
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
