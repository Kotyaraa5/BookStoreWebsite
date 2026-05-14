import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cart, removeFromCart, cartTotal } = useCart();

  const containerStyle = {
    padding: '60px 80px',
    maxWidth: '1000px',
    margin: '0 auto',
  };

  const titleStyle = {
    fontFamily: 'serif',
    fontSize: '48px',
    textTransform: 'uppercase',
    marginBottom: '40px',
  };

  const cartItemStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '20px',
    background: '#fff',
    marginBottom: '15px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
  };

  const itemInfoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  };

  const bookPreviewStyle = {
    width: '60px',
    height: '80px',
    background: '#5c4d43',
  };

  const itemDetailsStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
  };

  const itemTitleStyle = {
    fontSize: '18px',
    fontWeight: 500,
  };

  const itemPriceStyle = {
    color: '#7a756f',
    fontSize: '16px',
  };

  const quantityStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  };

  const qtyBtnStyle = {
    width: '30px',
    height: '30px',
    border: '1px solid #c4bcab',
    background: 'transparent',
    cursor: 'pointer',
    fontSize: '18px',
  };

  const removeBtnStyle = {
    color: '#e74c3c',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '14px',
  };

  const totalStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '40px',
    padding: '30px',
    background: '#5c4d43',
    color: 'white',
  };

  const totalLabelStyle = {
    fontSize: '24px',
    fontFamily: 'serif',
  };

  const totalAmountStyle = {
    fontSize: '32px',
    fontFamily: 'serif',
  };

  const checkoutBtnStyle = {
    background: '#d17a22',
    color: 'white',
    border: 'none',
    padding: '15px 40px',
    fontSize: '18px',
    cursor: 'pointer',
  };

  const emptyStyle = {
    textAlign: 'center',
    padding: '60px',
    color: '#7a756f',
  };

  return (
    <div style={{ backgroundColor: '#ede6d6', minHeight: '100vh' }}>
      <Header variant="dark" />
      <div style={containerStyle}>
        <h1 style={titleStyle}>Корзина</h1>

        {cart.length === 0 ? (
          <div style={emptyStyle}>
            <p>Ваша корзина пуста</p>
            <Link to="/shop" style={{ color: '#d17a22', marginTop: '20px', display: 'inline-block' }}>
              Перейти в магазин
            </Link>
          </div>
        ) : (
          <>
            {cart.map(item => (
              <div key={item.id} style={cartItemStyle}>
                <div style={itemInfoStyle}>
                  <div style={bookPreviewStyle}></div>
                  <div style={itemDetailsStyle}>
                    <span style={itemTitleStyle}>{item.title || 'Книга'}</span>
                    <span style={itemPriceStyle}>{item.price || 500} ₽</span>
                  </div>
                </div>
                <div style={quantityStyle}>
                  <button style={qtyBtnStyle}>-</button>
                  <span>{item.quantity}</span>
                  <button style={qtyBtnStyle}>+</button>
                  <button onClick={() => removeFromCart(item.id)} style={removeBtnStyle}>Удалить</button>
                </div>
              </div>
            ))}

            <div style={totalStyle}>
              <span style={totalLabelStyle}>Итого:</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <span style={totalAmountStyle}>{cartTotal} ₽</span>
                <Link to="/delivery">
                  <button style={checkoutBtnStyle}>Оформить</button>
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;