import React from 'react';
import Header from '../components/Header';

const Delivery = () => {
  return (
    <>
      <Header />
      <div style={{
        maxWidth: '1000px',
        margin: '0 auto',
        padding: '60px 40px',
      }}>
        <h1 style={{
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          marginBottom: '15px',
        }}>
          ДОСТАВКА
        </h1>
        <p style={{
          color: 'var(--text-muted)',
          marginBottom: '50px',
          lineHeight: 1.6,
        }}>
          Заполните анкету для рассчёта стоимости и срока.
          <br />
          Доставка осуществляется через — CDEK.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '80px',
        }}>
          <div>
            {['ФИО', 'Город', 'Адрес', 'Номер телефона', 'Почта'].map((placeholder, idx) => (
              <div key={idx} style={{ marginBottom: '25px' }}>
                <input
                  type="text"
                  placeholder={placeholder}
                  style={{
                    width: '100%',
                    background: 'transparent',
                    border: 'none',
                    borderBottom: '1px solid var(--border-line)',
                    padding: '15px 0',
                    fontSize: '1.2rem',
                    color: 'var(--text-muted)',
                  }}
                />
              </div>
            ))}
          </div>

          <div>
            <div style={{
              border: '1px solid var(--border-line)',
              width: '120px',
              height: '180px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              marginBottom: '40px',
              borderRadius: '4px',
            }}>
              <span style={{ fontSize: '2rem', marginBottom: '10px' }}>+</span>
              <span style={{ fontSize: '0.9rem' }}>Добавьте книгу</span>
            </div>

            <div style={{ fontSize: '1.8rem', marginBottom: '15px' }}>Срок: —</div>
            <div style={{ fontSize: '1.8rem', marginBottom: '30px' }}>Стоимость: —</div>

            <button style={{
              width: '100%',
              backgroundColor: 'var(--bg-brown)',
              color: '#dcd3c1',
              border: 'none',
              padding: '18px 40px',
              fontSize: '1.4rem',
              cursor: 'pointer',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
            }}>
              Отправить анкету
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Delivery;