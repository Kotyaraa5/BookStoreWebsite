import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Header = () => {
  const location = useLocation();
  const { user, openLoginModal, openProfileModal } = useAuth();
  const { cartCount, toggleCart } = useCart();

  const isActive = (path) => location.pathname === path;

  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px 60px',
      backgroundColor: 'var(--bg-brown)',
      color: 'white',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <Link to="/" style={{
        fontSize: '22px',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        color: 'white',
      }}>
        READWELL
      </Link>
      
      <div style={{
        position: 'absolute',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '40px',
      }}>
        <Link to="/" style={{
          color: 'white',
          fontSize: '14px',
          paddingBottom: '5px',
          borderBottom: isActive('/') ? '1px solid white' : 'none',
        }}>
          Главная
        </Link>
        <Link to="/shop" style={{
          color: 'rgba(255,255,255,0.7)',
          fontSize: '14px',
          paddingBottom: '5px',
          borderBottom: isActive('/shop') ? '1px solid white' : 'none',
        }}>
          Магазин
        </Link>
        <Link to="/mybooks" style={{
          color: 'rgba(255,255,255,0.7)',
          fontSize: '14px',
          paddingBottom: '5px',
          borderBottom: isActive('/mybooks') ? '1px solid white' : 'none',
        }}>
          Мои книги
        </Link>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <button onClick={toggleCart} style={{
          color: 'white',
          fontSize: '14px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
        }}>
          Корзина {cartCount > 0 && <span style={{ color: 'var(--accent-orange)' }}>+{cartCount}</span>}
        </button>
        
        {user ? (
          <button onClick={openProfileModal} style={{
            border: '1px solid rgba(255,255,255,0.4)',
            padding: '8px 20px',
            color: 'white',
            fontSize: '14px',
            cursor: 'pointer',
            background: 'transparent',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}>
            {user.avatar ? (
              <img src={user.avatar} alt="Аватар" style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                objectFit: 'cover',
              }} />
            ) : (
              <span style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
              }}>
                👤
              </span>
            )}
            {user.firstName}
          </button>
        ) : (
          <button onClick={openLoginModal} style={{
            border: '1px solid rgba(255,255,255,0.4)',
            padding: '8px 20px',
            color: 'white',
            fontSize: '14px',
            cursor: 'pointer',
            background: 'transparent',
          }}>
            Войти
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;