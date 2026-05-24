import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { usePurchases } from '../../context/PurchasesContext';
import CartItem from '../../components/CartItem/CartItem';
import DeliveryMap from '../../components/DeliveryMap/DeliveryMap';
import './Cart.css';

const Cart = () => {
  const { cartItems, loadCart } = useCart();
  const { addPurchase } = usePurchases();
  const [purchaseType, setPurchaseType] = useState('delivery');
  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    phone: '',
    postalCode: ''
  });
  const [deliveryLocation, setDeliveryLocation] = useState(null);

  const filteredItems = cartItems.filter(item => {
    if (purchaseType === 'delivery') {
      return item.type === 'hardcover';
    } else {
      return item.type === 'online';
    }
  });

  const filteredTotalPrice = filteredItems.reduce((sum, item) => {
    const price = item.type === 'hardcover' ? item.book.hardcover_price : item.book.online_price;
    return sum + (price * item.quantity);
  }, 0);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckout = async () => {
    if (filteredItems.length > 0) {
      const deliveryInfo = purchaseType === 'delivery' ? {
        fullName: formData.fullName,
        address: formData.address,
        phone: formData.phone,
        postalCode: formData.postalCode,
        lat: deliveryLocation?.lat ?? null,
        lng: deliveryLocation?.lng ?? null,
        distanceKm: deliveryLocation?.distanceKm ?? null,
        days: deliveryLocation?.days ?? null,
      } : null;

      const result = await addPurchase(filteredItems, filteredTotalPrice, purchaseType, deliveryInfo);

      if (result.success) {
        await loadCart();
        alert(`Заказ оформлен!\nТип покупки: ${purchaseType === 'delivery' ? 'Бумажная книга' : 'Электронная книга'}\nСумма: ${filteredTotalPrice} ₽`);
      } else {
        alert('Ошибка оформления заказа: ' + (result.error || 'Неизвестная ошибка'));
      }
    }
  };

  const isFormValid = () => {
    if (purchaseType === 'online') {
      return formData.postalCode && formData.phone;
    }
    return formData.fullName && formData.address && formData.phone && formData.postalCode && deliveryLocation;
  };

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1 className="cart-title">
          <span 
            className={`cart-title-part ${purchaseType === 'online' ? 'active' : 'inactive'}`}
            onClick={() => setPurchaseType('online')}
            style={{ cursor: 'pointer' }}
          >
            КУПИТЬ ОНЛАЙН
          </span>
          <span className="cart-title-separator">/</span>
          <span 
            className={`cart-title-part ${purchaseType === 'delivery' ? 'active' : 'inactive'}`}
            onClick={() => setPurchaseType('delivery')}
            style={{ cursor: 'pointer' }}
          >
            ЗАКАЗАТЬ ДОСТАВКУ
          </span>
        </h1>
        
        <div className="cart-content">
          <div className="cart-form-section">

            <form>
              {purchaseType === 'delivery' && (
                <>
                  <div className="form-group">
                    <div className="form-input-wrapper">
                      <input
                        type="text"
                        name="fullName"
                        className="form-input"
                        placeholder="ФИО"
                        value={formData.fullName}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <div className="form-input-wrapper">
                      <input
                        type="text"
                        name="address"
                        className="form-input"
                        placeholder="Адрес (можно ввести вручную или выбрать на карте)"
                        value={formData.address}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                  <DeliveryMap
                    onLocationSelect={(loc) => {
                      setDeliveryLocation(loc);
                      if (loc.address) {
                        setFormData(prev => ({ ...prev, address: loc.address }));
                      }
                    }}
                  />
                </>
              )}
              <div className="form-group">
                <div className="form-input-wrapper">
                  <input
                    type="tel"
                    name="phone"
                    className="form-input"
                    placeholder="Номер телефона"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <div className="form-group">
                <div className="form-input-wrapper">
                  <input
                    type="text"
                    name="postalCode"
                    className="form-input"
                    placeholder="Почтовый индекс"
                    value={formData.postalCode}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </form>
          </div>

          <div className="cart-items-section">
            {filteredItems.length === 0 ? (
              <div className="empty-cart">
                <p>В этой категории нет товаров</p>
                <Link 
                  to="/shop" 
                  className="go-to-shop-btn"
                >
                  {purchaseType === 'delivery'
                    ? 'Добавьте бумажные книги'
                    : 'Добавьте электронные книги'}
                </Link>
              </div>
            ) : (
              <>
                <div className="cart-items-list">
                  {filteredItems.map(item => (
                    <CartItem key={`${item.id}-${item.type}`} item={item} />
                  ))}
                </div>

                <div className="cart-summary">
                  <div className="summary-row">
                    <span className="summary-label">Срок:</span>
                    <span className="summary-value">
                      {purchaseType === 'delivery' && deliveryLocation?.days
                        ? `${deliveryLocation.days} дн.`
                        : '—'}
                    </span>
                  </div>
                  <div className="summary-row total-price">
                    <span className="summary-label">Стоимость:</span>
                    <span className="summary-value">{filteredTotalPrice} ₽</span>
                  </div>
                </div>

                <button 
                  className="checkout-btn"
                  onClick={handleCheckout}
                  disabled={!isFormValid() || filteredItems.length === 0}
                >
                  Купить
                </button>

                {purchaseType === 'delivery' && (
                  <div className="delivery-info">
                    Заполните анкету для расчета стоимости и срока.
                    Доставка осуществляется в ближайшее отделение СДЭК или Почта России совершенно бесплатно.
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;