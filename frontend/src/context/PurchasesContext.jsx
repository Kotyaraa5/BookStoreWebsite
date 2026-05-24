import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { purchasesApi } from '../api';

const PurchasesContext = createContext(null);

export const PurchasesProvider = ({ children }) => {
  const [purchases, setPurchases] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      loadPurchases();
    } else {
      setPurchases([]);
    }
  }, [isAuthenticated]);

  const loadPurchases = async () => {
    try {
      setIsLoading(true);
      const response = await purchasesApi.getAll();
      if (response.data.success) {
        setPurchases(response.data.data);
      }
    } catch {
    } finally {
      setIsLoading(false);
    }
  };

  const addPurchase = async (items, totalPrice, type = 'online', deliveryInfo = null) => {
    try {
      const response = await purchasesApi.create({
        type,
        items: items.map(item => ({
          book_id: item.book_id || item.id,
          type: item.type,
          quantity: item.quantity,
          price: item.type === 'hardcover' ? item.book.hardcover_price : item.book.online_price,
        })),
        total_price: totalPrice,
        delivery_info: deliveryInfo,
      });

      if (response.data.success) {
        await loadPurchases();
        return { success: true };
      }
    } catch {
      return { success: false, error: 'Ошибка создания заказа' };
    }
  };

  const getPurchaseById = (id) => {
    return purchases.find(p => p.id === Number(id));
  };

  const updatePurchaseStatus = async (purchaseId, status) => {
    try {
      const response = await purchasesApi.updateStatus(purchaseId, status);
      if (response.data.success) {
        setPurchases(prev => 
          prev.map(purchase => 
            purchase.id === Number(purchaseId) 
              ? { ...purchase, status } 
              : purchase
          )
        );
      }
    } catch {
    }
  };

  const isPurchased = (bookId, type = null) => {
    return purchases.some(purchase => 
      purchase.items.some(item => {
        const matchesBook = item.book_id === Number(bookId);
        if (type) {
          return matchesBook && item.type === type;
        }
        return matchesBook;
      })
    );
  };

  const getPurchaseStatus = (bookId, type = null) => {
    for (const purchase of purchases) {
      const item = purchase.items.find(item => {
        const matchesBook = item.book_id === Number(bookId);
        if (type) {
          return matchesBook && item.type === type;
        }
        return matchesBook;
      });
      if (item) {
        return purchase.status;
      }
    }
    return null;
  };

  return (
    <PurchasesContext.Provider value={{ 
      purchases, 
      isLoading, 
      addPurchase, 
      getPurchaseById, 
      updatePurchaseStatus, 
      isPurchased, 
      getPurchaseStatus 
    }}>
      {children}
    </PurchasesContext.Provider>
  );
};

export const usePurchases = () => {
  const context = useContext(PurchasesContext);
  if (!context) {
    throw new Error('usePurchases должен использоваться внутри PurchasesProvider');
  }
  return context;
};
