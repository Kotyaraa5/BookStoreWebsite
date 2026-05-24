import React from 'react';
import { useCart } from '../../context/CartContext';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const getTypeLabel = (type) => {
    return type === 'hardcover' ? 'Бумажная книга' : 'Электронная книга';
  };

  const getItemPrice = () => {
    return item.type === 'hardcover' ? item.book.hardcover_price : item.book.online_price;
  };

  return (
    <div className="cart-item">
      {item.book.cover ? (
        <img 
          src={item.book.cover} 
          alt={item.book.title}
          className="cart-item-image"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
      ) : null}
      <div className="cart-item-placeholder" style={{ display: item.book.cover ? 'none' : 'flex' }}>
        <span>Нет<br/>фото</span>
      </div>

      <div className="cart-item-info">
        <div>
          <h3 className="cart-item-title">{item.book.title}</h3>
          <p className="cart-item-author">{item.book.author}</p>
          <p className="cart-item-type">{getTypeLabel(item.type)}</p>
          <p className="cart-item-price">{getItemPrice()} ₽</p>
        </div>

        <div className="cart-item-actions">
          {item.type === 'hardcover' ? (
            <div className="quantity-control">
              <button 
                className="quantity-btn"
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
              >
                −
              </button>
              <span className="quantity-value">{item.quantity}</span>
              <button 
                className="quantity-btn"
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
              >
                +
              </button>
            </div>
          ) : (
            <span className="quantity-value">1 шт.</span>
          )}
          <button 
            className="remove-btn"
            onClick={() => removeFromCart(item.id)}
          >
            Удалить
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
