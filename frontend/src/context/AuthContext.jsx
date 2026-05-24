import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../api/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('readwell_user');
    if (savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch {
        return null;
      }
    }
    return null;
  });
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('readwell_token'));
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('readwell_token');
    if (token) {
      loadUser();
    } else {
      setIsLoading(false);
    }

    const handleLogout = (e) => {
      logout();
      setError(e.detail || 'Сессия истекла');
    };
    window.addEventListener('auth:logout', handleLogout);
    return () => window.removeEventListener('auth:logout', handleLogout);
  }, []);

  const loadUser = async () => {
    try {
      setIsLoading(true);
      const response = await api.get('/me');
      if (response.data.success) {
        setUser(response.data.user);
        setIsAuthenticated(true);
        localStorage.setItem('readwell_user', JSON.stringify(response.data.user));
      }
    } catch (err) {
      localStorage.removeItem('readwell_token');
      localStorage.removeItem('readwell_user');
      setIsAuthenticated(false);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setError(null);
      const response = await api.post('/login', { email, password });
      
      if (response.data.success) {
        const { token, user } = response.data;
        localStorage.setItem('readwell_token', token);
        localStorage.setItem('readwell_user', JSON.stringify(user));
        setUser(user);
        setIsAuthenticated(true);
        return { success: true };
      }
    } catch (err) {
      const message = err.response?.data?.error || 'Неверный email или пароль';
      setError(message);
      return { success: false, error: message };
    }
  };

  const register = async (email, password, name) => {
    try {
      setError(null);
      const response = await api.post('/register', { 
        name, 
        email, 
        password, 
        password_confirmation: password 
      });
      
      if (response.data.success) {
        const { token, user } = response.data;
        localStorage.setItem('readwell_token', token);
        localStorage.setItem('readwell_user', JSON.stringify(user));
        setUser(user);
        setIsAuthenticated(true);
        return { success: true };
      }
    } catch (err) {
      const message = err.response?.data?.message || 'Ошибка регистрации';
      setError(message);
      return { success: false, error: message };
    }
  };

  const logout = async () => {
    try {
      await api.post('/logout');
    } catch (err) {
    } finally {
      localStorage.removeItem('readwell_token');
      localStorage.removeItem('readwell_user');
      setUser(null);
      setIsAuthenticated(false);
      setError(null);
    }
  };

  const updateUser = async (userData) => {
    try {
      const response = await api.put('/profile', userData);
      if (response.data.success) {
        setUser(response.data.user);
        localStorage.setItem('readwell_user', JSON.stringify(response.data.user));
        return { success: true };
      }
      return { success: false, error: response.data.error || 'Ошибка обновления профиля' };
    } catch (err) {
      const serverError = err.response?.data?.error
        || err.response?.data?.message
        || (err.response?.status === 422 ? 'Ошибка валидации данных' : null);
      return { success: false, error: serverError || 'Ошибка обновления профиля' };
    }
  };

  const clearError = () => setError(null);

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated, 
      isLoading, 
      error,
      login, 
      logout, 
      register, 
      updateUser,
      clearError
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth должен использоваться внутри AuthProvider');
  }
  return context;
};
