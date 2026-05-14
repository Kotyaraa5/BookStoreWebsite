import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Header = ({ variant = 'dark' }) => {
  const location = useLocation();
  const { user, openModal, logout } = useAuth();
  const { cartCount, toggleCart } = useCart();

  const isActive = (path) => location.pathname === path;

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: variant === 'dark' ? '15px 60px' : '40px 80px',
    backgroundColor: variant === 'dark' ? '#5c4d43' : 'transparent',
    color: variant === 'dark' ? 'white' : 'inherit',
    position: 'relative',
    zIndex: 10,
  };

  const logoStyle = {
    fontFamily: 'serif',
    fontSize: variant === 'dark' ? '22px' : '24px',
    letterSpacing: '1px',
    textTransform: 'uppercase',
  };

  const navStyle = {
    display: 'flex',
    gap: '30px',
  };

  const linkStyle = (active) => ({
    color: active ? (variant === 'dark' ? 'white' : '#2d2926') : (variant === 'dark' ? 'rgba(255,255,255,0.7)' : '#6b665f'),
    fontSize: '14px',
    position: 'relative',
  });

  const activeLinkAfter = {
    content: '""',
    position: 'absolute',
    bottom: '-5px',
    left: '0',
    width: '100%',
    height: '1px',
    background: variant === 'dark' ? 'white' : '#2d2926',
    borderRadius: '50%',
  };

  const userAreaStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  };

  const cartBtnStyle = {
    color: 'white',
    textDecoration: 'none',
    fontSize: '14px',
    cursor: 'pointer',
  };

  const loginBtnStyle = {
    border: '1px solid rgba(255,255,255,0.4)',
    padding: '8px 25px',
    color: 'white',
    textDecoration: 'none',
    fontSize: '14px',
    cursor: 'pointer',
  };

  const userBtnStyle = {
    color: 'white',
    textDecoration: 'none',
    fontSize: '14px',
    cursor: 'pointer',
  };

  return (
    <header style={headerStyle}>
      <div style={logoStyle}>
        <Link to="/" style={{ color: variant === 'dark' ? 'white' : 'inherit' }}>READWELL</Link>
      </div>
      <nav style={navStyle}>
        <Link to="/" style={linkStyle(isActive('/'))}>
          Главная
          {isActive('/') && <span style={activeLinkAfter}></span>}
        </Link>
        <Link to="/shop" style={linkStyle(isActive('/shop'))}>
          Магазин
          {isActive('/shop') && <span style={activeLinkAfter}></span>}
        </Link>
        <Link to="/mybooks" style={linkStyle(isActive('/mybooks'))}>
          Мои книги
          {isActive('/mybooks') && <span style={activeLinkAfter}></span>}
        </Link>
        <Link to="/delivery" style={linkStyle(isActive('/delivery'))}>
          Доставка
          {isActive('/delivery') && <span style={activeLinkAfter}></span>}
        </Link>
      </nav>
      <div style={userAreaStyle}>
        <button onClick={toggleCart} style={cartBtnStyle}>
          Корзина {cartCount > 0 && <span style={{ color: '#d17a22' }}>+{cartCount}</span>}
        </button>
        {user ? (
          <button onClick={logout} style={userBtnStyle}>{user.name}</button>
        ) : (
          <button onClick={openModal} style={loginBtnStyle}>Войти</button>
        )}
      </div>
    </header>
  );
};

export default Header;