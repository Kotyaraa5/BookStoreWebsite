import React, { useState } from 'react';
import Header from '../components/Header';
import { useCart } from '../context/CartContext';

const categories = [
  'Архитектура',
  'Искусство',
  'Биография',
  'Бизнес',
  'Детективы',
  'Компьютеры',
];

const mockBooks = [
  { id: 1, title: 'Книга 1', color: '#000' },
  { id: 2, title: 'Книга 2', color: '#27ae60' },
  { id: 3, title: 'Книга 3', color: '#f1c40f' },
  { id: 4, title: 'Книга 4', color: '#2c3e50' },
  { id: 5, title: 'Книга 5', color: '#e74c3c' },
  { id: 6, title: 'Книга 6', color: '#9b59b6' },
];

const Shop = () => {
  const [search, setSearch] = useState('');
  const { addToCart } = useCart();

  const wrapperStyle = {
    display: 'grid',
    gridTemplateColumns: '320px 1fr',
    minHeight: '100vh',
  };

  const sidebarStyle = {
    backgroundColor: '#e5dec9',
    padding: '50px 40px',
    borderRight: '1px solid rgba(0,0,0,0.05)',
  };

  const sidebarTitleStyle = {
    fontFamily: 'serif',
    fontSize: '32px',
    textTransform: 'uppercase',
    marginBottom: '30px',
    fontWeight: 400,
  };

  const categoryItemStyle = {
    marginBottom: '12px',
    fontSize: '18px',
    color: '#7a756f',
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
  };

  const categoryBeforeStyle = {
    content: '"○"',
    marginRight: '12px',
    fontSize: '14px',
  };

  const contentStyle = {
    padding: '40px 60px',
  };

  const searchContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    borderBottom: '1px solid #c4bcab',
    paddingBottom: '10px',
    marginBottom: '50px',
    maxWidth: '600px',
  };

  const searchInputStyle = {
    background: 'transparent',
    border: 'none',
    outline: 'none',
    fontSize: '20px',
    width: '100%',
    color: '#7a756f',
    paddingLeft: '15px',
  };

  const sectionHeaderStyle = {
    fontFamily: 'serif',
    fontSize: '28px',
    marginBottom: '25px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  };

  const booksRowStyle = {
    display: 'flex',
    gap: '25px',
    marginBottom: '60px',
    overflowX: 'auto',
    paddingBottom: '10px',
  };

  const bookCardStyle = (color) => ({
    minWidth: '150px',
    height: '220px',
    background: color,
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    borderRadius: '3px',
    cursor: 'pointer',
    transition: 'transform 0.2s',
  });

  const helpBtnStyle = {
    position: 'fixed',
    bottom: '30px',
    right: '30px',
    width: '45px',
    height: '45px',
    background: '#f1ede3',
    border: '1px solid #dcd3c1',
    borderRadius: '10px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '20px',
    color: '#888',
  };

  const handleAddToCart = (book) => {
    addToCart({ ...book, price: 500 });
  };

  return (
    <div style={{ backgroundColor: '#ede6d6', minHeight: '100vh' }}>
      <Header variant="dark" />
      <div style={wrapperStyle}>
        <aside style={sidebarStyle}>
          <h2 style={sidebarTitleStyle}>КАТЕГОРИИ</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {categories.map((cat, idx) => (
              <li key={idx} style={categoryItemStyle}>
                <span style={categoryBeforeStyle}>○</span>
                {cat}
              </li>
            ))}
          </ul>
        </aside>

        <main style={contentStyle}>
          <div style={searchContainerStyle}>
            <span>🔍</span>
            <input
              type="text"
              placeholder="Введите название книги"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={searchInputStyle}
            />
          </div>

          <div style={sectionHeaderStyle}>
            Вам может понравиться <span>⌃</span>
          </div>
          <div style={booksRowStyle}>
            {mockBooks.map(book => (
              <div
                key={book.id}
                style={bookCardStyle(book.color)}
                onClick={() => handleAddToCart(book)}
                title="Нажмите для добавления в корзину"
              />
            ))}
          </div>

          <div style={sectionHeaderStyle}>
            Лучшие отзывы <span>⌵</span>
          </div>
          <div style={booksRowStyle}>
            {mockBooks.slice(2).map(book => (
              <div key={book.id} style={bookCardStyle(book.color)} />
            ))}
          </div>

          <div style={sectionHeaderStyle}>
            Популярные новинки <span>⌃</span>
          </div>
          <div style={booksRowStyle}>
            {mockBooks.slice(0, 4).map(book => (
              <div key={book.id} style={bookCardStyle(book.color)} />
            ))}
          </div>
        </main>
      </div>

      <div style={helpBtnStyle}>?</div>
    </div>
  );
};

export default Shop;