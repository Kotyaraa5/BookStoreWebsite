import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

const DEFAULT_USER = {
  email: 'user@readwell.ru',
  password: '123456',
};

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('readwell_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('readwell_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('readwell_user');
    }
  }, [user]);

  const login = (email, password) => {
    if (email === DEFAULT_USER.email && password === DEFAULT_USER.password) {
      const userData = {
        email: DEFAULT_USER.email,
        firstName: user?.firstName || 'Иван',
        lastName: user?.lastName || 'Иванов',
        avatar: user?.avatar || null,
      };
      setUser(userData);
      setShowLoginModal(false);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setShowProfileModal(false);
    localStorage.removeItem('readwell_user');
    navigate('/');
  };

  const updateProfile = (data) => {
    setUser(prev => ({
      ...prev,
      ...data,
    }));
  };

  const openLoginModal = () => setShowLoginModal(true);
  const closeLoginModal = () => setShowLoginModal(false);
  const openProfileModal = () => setShowProfileModal(true);
  const closeProfileModal = () => setShowProfileModal(false);

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      updateProfile,
      showLoginModal,
      showProfileModal,
      openLoginModal,
      closeLoginModal,
      openProfileModal,
      closeProfileModal,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);