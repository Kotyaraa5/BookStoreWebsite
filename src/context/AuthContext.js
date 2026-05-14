import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const hardcodedUser = {
    email: 'user@readwell.ru',
    password: '123456',
    name: 'Иван Иванов'
  };

  const login = (email, password) => {
    if (email === hardcodedUser.email && password === hardcodedUser.password) {
      setUser({
        email: hardcodedUser.email,
        name: hardcodedUser.name
      });
      setShowModal(false);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);

  return (
    <AuthContext.Provider value={{ user, login, logout, showModal, openModal, closeModal }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);