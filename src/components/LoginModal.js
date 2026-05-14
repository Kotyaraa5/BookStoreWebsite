import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

const LoginModal = () => {
  const { showLoginModal, login, user, closeLoginModal } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!showLoginModal) {
      setEmail('');
      setPassword('');
      setError('');
    }
  }, [showLoginModal]);

  if (!showLoginModal || user) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(email, password);
    if (!success) {
      setError('Неверный email или пароль');
    } else {
      setError('');
    }
  };

  const handleClose = () => {
    closeLoginModal();
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <button style={closeBtnStyle} onClick={handleClose}>×</button>
        <h2 style={titleStyle}>Вход</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
          />
          <input
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />
          {error && <div style={errorStyle}>{error}</div>}
          <button type="submit" style={btnStyle}>Войти</button>
        </form>
        <p style={hintStyle}>demo: user@readwell.ru / 123456</p>
      </div>
    </div>
  );
};

const overlayStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: 'rgba(0,0,0,0.5)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
};

const modalStyle = {
  position: 'relative',
  background: '#ede6d6',
  padding: '40px',
  borderRadius: '8px',
  width: '400px',
  maxWidth: '90%',
  boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
};

const titleStyle = {
  fontFamily: 'serif',
  fontSize: '32px',
  textTransform: 'uppercase',
  marginBottom: '30px',
  textAlign: 'center',
};

const inputStyle = {
  width: '100%',
  padding: '15px',
  marginBottom: '20px',
  border: '1px solid #c4bcab',
  background: 'transparent',
  fontSize: '16px',
  outline: 'none',
};

const btnStyle = {
  width: '100%',
  padding: '15px',
  background: '#5c4d43',
  color: '#dcd3c1',
  border: 'none',
  fontSize: '18px',
  cursor: 'pointer',
};

const closeBtnStyle = {
  position: 'absolute',
  top: '10px',
  right: '15px',
  fontSize: '24px',
  cursor: 'pointer',
  color: '#7a756f',
  background: 'none',
  border: 'none',
};

const errorStyle = {
  color: '#e74c3c',
  marginBottom: '15px',
  textAlign: 'center',
};

const hintStyle = {
  textAlign: 'center',
  marginTop: '20px',
  fontSize: '14px',
  color: '#6b665f',
};

export default LoginModal;