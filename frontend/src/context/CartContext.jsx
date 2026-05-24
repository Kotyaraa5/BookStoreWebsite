import React, { createContext, useState, useContext, useEffect, useMemo } from 'react';
import { useAuth } from './AuthContext';
import { cartApi } from '../api';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      loadCart();
    } else {
      setCartItems([]);
    }
  }, [isAuthenticated]);

  const loadCart = async () => {
    try {
      setIsLoading(true);
      const response = await cartApi.getAll();
      if (response.data.success) {
        setCartItems(response.data.data);
      }
    } catch (err) {
    } finally {
      setIsLoading(false);
    }
  };

  const totalPrice = useMemo(() => {
    return cartItems.reduce((sum, item) => {
      const price = item.type === 'hardcover' ? item.book.hardcover_price : item.book.online_price;
      return sum + (price * item.quantity);
    }, 0);
  }, [cartItems]);

  const purchaseType = useMemo(() => {
    if (cartItems.length === 0) return 'delivery';
    const hasHardcover = cartItems.some(item => item.type === 'hardcover');
    return hasHardcover ? 'delivery' : 'online';
  }, [cartItems]);

  const addToCart = async (book, type = 'online') => {
    if (!isAuthenticated) {
      window.dispatchEvent(new CustomEvent('auth:logout', { detail: 'Войдите, чтобы добавить в корзину' }));
      return;
    }

    try {
      const response = await cartApi.add({
        book_id: book.id,
        type,
        quantity: 1,
      });
      if (response.data.success) {
        await loadCart();
      }
    } catch (err) {
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      await cartApi.remove(itemId);
      setCartItems(prev => prev.filter(item => item.id !== itemId));
    } catch (err) {
    }
  };

  const updateQuantity = async (itemId, quantity) => {
    if (quantity <= 0) {
      await removeFromCart(itemId);
      return;
    }
    try {
      const response = await cartApi.update(itemId, quantity);
      if (response.data.success) {
        setCartItems(prev =>
          prev.map(item =>
            item.id === itemId ? { ...item, quantity } : item
          )
        );
      }
    } catch (err) {
    }
  };

  const clearCart = async () => {
    try {
      await cartApi.clear();
      setCartItems([]);
    } catch (err) {
    }
  };

  const clearCartByType = async (type) => {
    try {
      const itemsToRemove = cartItems.filter(item => item.type === type);
      for (const item of itemsToRemove) {
        await cartApi.remove(item.id);
      }
      setCartItems(prev => prev.filter(item => item.type !== type));
    } catch (err) {
    }
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      totalPrice,
      cartCount,
      purchaseType,
      isLoading,
      loadCart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      clearCartByType
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart должен использоваться внутри CartProvider');
  }
  return context;
};
