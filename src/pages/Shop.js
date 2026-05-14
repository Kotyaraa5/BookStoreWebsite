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

  const handleAddToCart = (book) => {
    addToCart({ ...book, price: 500 });
  };

  return (
    <>
      <Header />
      <div style={{
        display: 'grid',
        gridTemplateColumns: '280px 1fr',
        minHeight: 'calc(100vh - 60px)',
      }}>
        <aside style={{
          backgroundColor: 'var(--bg-sidebar)',
          padding: '50px 40px',
          borderRight: '1px solid var(--border-line)',
        }}>
          <h2 style={{
            fontSize: '1.8rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            marginBottom: '30px',
          }}>
            КАТЕГОРИИ
          </h2>
          <ul style={{ padding: 0 }}>
            {categories.map((cat, idx) => (
              <li key={idx} style={{
                marginBottom: '15px',
                fontSize: '1.1rem',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}>
                <span style={{ fontSize: '0.8rem' }}>○</span>
                {cat}
              </li>
            ))}
          </ul>
        </aside>

        <main style={{
          padding: '40px 60px',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            borderBottom: '1px solid var(--border-line)',
            paddingBottom: '15px',
            marginBottom: '50px',
            maxWidth: '600px',
          }}>
            <span style={{ fontSize: '1.2rem' }}>🔍</span>
            <input
              type="text"
              placeholder="Введите название книги"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                outline: 'none',
                fontSize: '1.2rem',
                width: '100%',
                color: 'var(--text-muted)',
                paddingLeft: '15px',
              }}
            />
          </div>

          {['Вам может понравиться', 'Лучшие отзывы', 'Популярные новинки'].map((section, idx) => (
            <div key={idx} style={{ marginBottom: '50px' }}>
              <h3 style={{
                fontSize: '1.5rem',
                marginBottom: '25px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}>
                {section}
              </h3>
              <div style={{
                display: 'flex',
                gap: '25px',
                overflowX: 'auto',
                paddingBottom: '15px',
              }}>
                {mockBooks.map(book => (
                  <div
                    key={book.id}
                    onClick={() => handleAddToCart(book)}
                    style={{
                      minWidth: '150px',
                      height: '220px',
                      background: book.color,
                      boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      transition: 'transform 0.2s',
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'translateY(-5px)'}
                    onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                    title="Нажмите для добавления в корзину"
                  />
                ))}
              </div>
            </div>
          ))}
        </main>
      </div>

      <button style={{
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        width: '50px',
        height: '50px',
        background: 'var(--white)',
        border: '1px solid var(--border-line)',
        borderRadius: '12px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '1.2rem',
        color: 'var(--text-muted)',
        cursor: 'pointer',
      }}>
        ?
      </button>
    </>
  );
};

export default Shop;