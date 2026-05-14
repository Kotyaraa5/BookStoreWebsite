import React from 'react';
import Header from '../components/Header';

const Delivery = () => {
  const containerStyle = {
    maxWidth: '1000px',
    margin: '60px auto',
    padding: '0 40px',
  };

  const h1Style = {
    fontFamily: 'serif',
    fontSize: '64px',
    textTransform: 'uppercase',
    marginBottom: '10px',
    letterSpacing: '2px',
  };

  const subtitleStyle = {
    color: '#7a756f',
    marginBottom: '50px',
    lineHeight: 1.4,
  };

  const formLayoutStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '80px',
  };

  const inputGroupStyle = {
    marginBottom: '25px',
  };

  const inputStyle = {
    width: '100%',
    background: 'transparent',
    border: 'none',
    borderBottom: '1px solid #c4bcab',
    padding: '15px 0',
    fontSize: '24px',
    color: '#7a756f',
    fontFamily: 'serif',
    outline: 'none',
  };

  const addBookSlotStyle = {
    border: '1px solid #c4bcab',
    width: '120px',
    height: '180px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#7a756f',
    cursor: 'pointer',
    marginBottom: '40px',
    textAlign: 'center',
    fontSize: '14px',
  };

  const plusIconStyle = {
    fontSize: '32px',
    fontWeight: 200,
    marginBottom: '10px',
  };

  const infoRowStyle = {
    fontSize: '32px',
    fontFamily: 'serif',
    marginBottom: '15px',
  };

  const btnSendStyle = {
    marginTop: '30px',
    backgroundColor: '#6b5d54',
    color: '#dcd3c1',
    border: 'none',
    padding: '20px 40px',
    fontSize: '28px',
    fontFamily: 'serif',
    width: '100%',
    cursor: 'pointer',
    boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
  };

  return (
    <div style={{ backgroundColor: '#ede6d6', minHeight: '100vh' }}>
      <Header variant="dark" />

      <div style={containerStyle}>
        <h1 style={h1Style}>ДОСТАВКА</h1>
        <p style={subtitleStyle}>
          Заполните анкету для рассчета стоимости и срока.<br />
          Доставка осуществляется через - CDEK.
        </p>

        <div style={formLayoutStyle}>
          <div className="inputs">
            <div style={inputGroupStyle}>
              <input type="text" placeholder="ФИО" style={inputStyle} />
            </div>
            <div style={inputGroupStyle}>
              <input type="text" placeholder="Город" style={inputStyle} />
            </div>
            <div style={inputGroupStyle}>
              <input type="text" placeholder="Адрес" style={inputStyle} />
            </div>
            <div style={inputGroupStyle}>
              <input type="text" placeholder="Номер телефона" style={inputStyle} />
            </div>
            <div style={inputGroupStyle}>
              <input type="text" placeholder="Почта" style={inputStyle} />
            </div>
          </div>

          <div className="summary">
            <div style={addBookSlotStyle}>
              <span style={plusIconStyle}>+</span>
              Добавьте книгу
            </div>

            <div style={infoRowStyle}>Срок: —</div>
            <div style={infoRowStyle}>Стоимость: —</div>

            <button style={btnSendStyle}>Отправить анкету</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Delivery;