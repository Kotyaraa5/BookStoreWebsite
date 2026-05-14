import React from 'react';
import Header from '../components/Header';

const MyBooks = () => {
  const containerStyle = {
    padding: '60px 80px',
    maxWidth: '1200px',
    margin: '0 auto',
  };

  const titleStyle = {
    fontFamily: 'serif',
    fontSize: '48px',
    textTransform: 'uppercase',
    marginBottom: '40px',
  };

  const bookGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '30px',
  };

  const bookCardStyle = {
    background: '#fff',
    padding: '20px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    borderRadius: '3px',
    minHeight: '280px',
  };

  const emptyStyle = {
    color: '#7a756f',
    fontSize: '18px',
    textAlign: 'center',
    padding: '60px',
  };

  return (
    <div style={{ backgroundColor: '#ede6d6', minHeight: '100vh' }}>
      <Header variant="dark" />
      <div style={containerStyle}>
        <h1 style={titleStyle}>Мои книги</h1>
        <div style={bookGridStyle}>
          <div style={bookCardStyle}>
            <div style={{ background: '#2c3e50', height: '180px', marginBottom: '15px' }}></div>
            <div style={{ fontSize: '16px', fontWeight: 500 }}>Пример книги</div>
            <div style={{ color: '#7a756f', fontSize: '14px' }}>Автор</div>
          </div>
        </div>
        <p style={emptyStyle}>У вас пока нет купленных книг</p>
      </div>
    </div>
  );
};

export default MyBooks;