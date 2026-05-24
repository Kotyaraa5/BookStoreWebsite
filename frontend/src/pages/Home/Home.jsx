import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <div className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            ПОКУПАЙТЕ КНИГИ<br />
            ПО ЛУЧШИМ ЦЕНАМ
          </h1>
          <p className="hero-subtitle">
            Исследуйте бескрайние вселенные мудрости и фантазии!<br />
            Откройте для себя новые интересные миры!<br />
            Купите новую любимую книгу сейчас.
          </p>
          <Link to="/shop">
            <button className="hero-btn">В каталог</button>
          </Link>
        </div>

        <img 
          src="/images/main-book-left.png" 
          alt="Книга слева"
          className="hero-book-left"
        />

        <img 
          src="/images/main-book.png" 
          alt="Главная книга"
          className="hero-book-main"
        />

        <div className="hero-images">
        </div>
      </div>
    </div>
  );
};

export default Home;