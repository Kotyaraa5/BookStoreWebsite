import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { normalizeStorageUrl } from '../../api';
import './Header.css';

const Header = () => {
  const { isAuthenticated, user, isLoading } = useAuth();
  const { cartCount } = useCart();
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 968);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 968);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const useLightIcons = isHomePage && !isMobile;

  return (
    <header className={`header ${isHomePage ? 'header-home' : ''}`}>
      <div className="header-content">
        <Link to="/" className="logo">
          READWELL
        </Link>

        <nav className="nav">
          <NavLink to="/" className="nav-link" end>
            Главная
          </NavLink>
          <NavLink to="/shop" className="nav-link">
            Каталог
          </NavLink>
          <NavLink to="/mybooks" className="nav-link">
            Мои книги
          </NavLink>
        </nav>

        <div className="header-right">
          <Link to="/cart" className="cart-link">
            <img 
              src={useLightIcons ? "/images/svg/shopping-basket-light.svg" : "/images/svg/shopping-basket-brown.svg"} 
              alt="Корзина" 
              className="cart-icon-svg"
            />
            {cartCount > 0 && (
              <span className="cart-badge">{cartCount}</span>
            )}
          </Link>

          {isLoading ? (
            <div className="user-menu">
              <div className={`user-avatar-circle ${useLightIcons ? 'home' : 'other'}`}>
                <img 
                  src={useLightIcons ? "/images/svg/user-brown.svg" : "/images/svg/user-light.svg"} 
                  alt="Загрузка" 
                  className="user-avatar-svg"
                />
              </div>
            </div>
          ) : isAuthenticated ? (
            <div className="user-menu">
              <Link to="/profile" className="user-avatar-link">
                {user?.avatar ? (
                  <img
                    src={normalizeStorageUrl(user.avatar)}
                    alt={user.name}
                    className="user-avatar-img"
                  />
                ) : (
                  <div className={`user-avatar-circle ${useLightIcons ? 'home' : 'other'}`}>
                    <img 
                      src={useLightIcons ? "/images/svg/user-brown.svg" : "/images/svg/user-light.svg"} 
                      alt="Профиль" 
                      className="user-avatar-svg"
                    />
                  </div>
                )}
              </Link>
            </div>
          ) : (
            <Link to="/login">
              <img 
                src={useLightIcons ? "/images/svg/user-light.svg" : "/images/svg/user-brown.svg"} 
                alt="Войти" 
                className="user-icon-svg"
              />
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;