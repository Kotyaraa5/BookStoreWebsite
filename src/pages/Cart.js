import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cart, removeFromCart, cartTotal } = useCart();

  return (
    <>
      <Header />
      <div style={{
        padding: '60px 80px',
        maxWidth: '1000px',
        margin: '0 auto',
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          marginBottom: '40px',
        }}>
          КОРЗИНА
        </h1>

        {cart.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '80px',
            color: 'var(--text-muted)',
          }}>
            <p style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Ваша корзина пуста</p>
            <Link to="/shop" style={{
              color: 'var(--accent-orange)',
              fontSize: '1.1rem',
            }}>
              Перейти в магазин
            </Link>
          </div>
        ) : (
          <>
            {cart.map(item => (
              <div key={item.id} style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '20px 25px',
                background: 'var(--white)',
                marginBottom: '15px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                borderRadius: '4px',
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                }}>
                  <div style={{
                    width: '60px',
                    height: '80px',
                    background: 'var(--bg-brown)',
                    borderRadius: '4px',
                  }}></div>
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '5px',
                  }}>
                    <span style={{ fontSize: '1.1rem', fontWeight: 500 }}>
                      {item.title || 'Книга'}
                    </span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
                      {item.price || 500} ₽
                    </span>
                  </div>
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '15px',
                }}>
                  <button style={{
                    width: '32px',
                    height: '32px',
                    border: '1px solid var(--border-line)',
                    background: 'transparent',
                    cursor: 'pointer',
                    fontSize: '1.1rem',
                  }}>
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button style={{
                    width: '32px',
                    height: '32px',
                    border: '1px solid var(--border-line)',
                    background: 'transparent',
                    cursor: 'pointer',
                    fontSize: '1.1rem',
                  }}>
                    +
                  </button>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    style={{
                      color: '#e74c3c',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      marginLeft: '15px',
                    }}
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))}

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '40px',
              padding: '25px 30px',
              background: 'var(--bg-brown)',
              color: 'white',
              borderRadius: '4px',
            }}>
              <span style={{ fontSize: '1.4rem' }}>Итого:</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
                <span style={{ fontSize: '1.8rem' }}>{cartTotal} ₽</span>
                <Link to="/delivery">
                  <button style={{
                    background: 'var(--accent-orange)',
                    color: 'white',
                    border: 'none',
                    padding: '15px 35px',
                    fontSize: '1rem',
                    cursor: 'pointer',
                  }}>
                    Оформить
                  </button>
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Cart;