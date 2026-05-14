import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const AuthGuard = ({ children }) => {
  const { user, openLoginModal } = useAuth();

  useEffect(() => {
    if (!user) {
      openLoginModal();
    }
  }, [user, openLoginModal]);

  if (!user) {
    return children;
  }

  return children;
};

export default AuthGuard;