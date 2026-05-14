import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';

const Home = () => {
  return (
    <>
      <Header />
      <div style={{
        minHeight: 'calc(100vh - 60px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
      }}>
        <div style={{
          padding: '80px',
          maxWidth: '1200px',
          zIndex: 1,
        }}>
          <h1 style={{
            fontSize: 'clamp(4rem, 8vw, 5rem)',
            textTransform: 'uppercase',
            letterSpacing: '0.03em',
            marginBottom: '25px',
            lineHeight: 1.1,
          }}>
            ПОКУПАЙТЕ КНИГИ<br />ПО ЛУЧШИМ ЦЕНАМ
          </h1>
          <p style={{
            fontSize: '1.1rem',
            color: 'var(--text-muted)',
            marginBottom: '40px',
            lineHeight: 1.7,
            maxWidth: '500px',
          }}>
            Исследуйте бесконечные миры знаний! 
            Совершите покупку своего следующего любимого чтива прямо сейчас
          </p>
          <Link to="/shop" style={{
            display: 'inline-block',
            backgroundColor: 'var(--bg-brown)',
            color: '#dcd3c1',
            padding: '18px 50px',
            fontSize: '1rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
          }}>
            КУПИТЬ СЕЙЧАС
          </Link>

          <div style={{
            display: 'flex',
            gap: '50px',
            marginTop: '80px',
          }}>
            <div>
              <span style={{ fontSize: '2rem', display: 'block' }}>📚</span>
              <p style={{ marginTop: '10px', fontSize: '0.95rem', color: 'var(--text-muted)' }}>
                Более 10000 книг
              </p>
            </div>
            <div>
              <span style={{ fontSize: '2rem', display: 'block' }}>🚚</span>
              <p style={{ marginTop: '10px', fontSize: '0.95rem', color: 'var(--text-muted)' }}>
                Быстрая доставка
              </p>
            </div>
            <div>
              <span style={{ fontSize: '2rem', display: 'block' }}>⭐</span>
              <p style={{ marginTop: '10px', fontSize: '0.95rem', color: 'var(--text-muted)' }}>
                Лучшие цены
              </p>
            </div>
          </div>
        </div>

        {/* Картинка в правой части */}
        <div style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '80px',
          maxWidth: '50%',
        }}>
          <img 
            src="/images/main-book.png" 
            alt="Книга" 
            style={{
              maxWidth: '1800px',
              maxHeight: '2200px',
              width: '100%',
              height: '100%',
              objectFit: 'contain',
            }}
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        </div>

        {/* Картинка в левом нижнем углу */}
        <div style={{
          position: 'absolute',
          bottom: '40px',
          left: '40px',
          zIndex: 0,
        }}>
          <img 
            src="/images/main-book2.png" 
            alt="Книга" 
            style={{
              width: '300px',
              height: 'auto',
              objectFit: 'contain',
              opacity: 0.5,
            }}
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        </div>
      </div>
    </>
  );
};

export default Home;