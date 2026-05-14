import React from 'react';
import Header from '../components/Header';

const MyBooks = () => {
  return (
    <>
      <Header />
      <div style={{
        padding: '60px 80px',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          marginBottom: '40px',
        }}>
          МОИ КНИГИ
        </h1>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '30px',
        }}>
          <div style={{
            background: 'var(--white)',
            padding: '20px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
            borderRadius: '4px',
          }}>
            <div style={{
              background: '#2c3e50',
              height: '180px',
              marginBottom: '15px',
              borderRadius: '4px',
            }}></div>
            <div style={{ fontSize: '1rem', fontWeight: 500 }}>Пример книги</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '5px' }}>Автор</div>
          </div>
        </div>

        <p style={{
          color: 'var(--text-muted)',
          fontSize: '1.1rem',
          textAlign: 'center',
          padding: '60px',
        }}>
          У вас пока нет купленных книг
        </p>
      </div>
    </>
  );
};

export default MyBooks;