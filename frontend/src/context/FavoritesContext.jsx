import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { favoritesApi, normalizeBook } from '../api';

const FavoritesContext = createContext(null);

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      loadFavorites();
    } else {
      setFavorites([]);
    }
  }, [isAuthenticated]);

  const loadFavorites = async () => {
    try {
      setIsLoading(true);
      const response = await favoritesApi.getAll();
      if (response.data.success) {
        setFavorites(response.data.data.map(normalizeBook));
      }
    } catch {
    } finally {
      setIsLoading(false);
    }
  };

  const toggleFavorite = async (book) => {
    if (!isAuthenticated) {
      window.dispatchEvent(new CustomEvent('auth:logout', { detail: 'Войдите, чтобы добавить в избранное' }));
      return;
    }

    try {
      const response = await favoritesApi.toggle(book.id);
      if (response.data.success) {
        if (response.data.is_favorite) {
          setFavorites(prev => [...prev, book]);
        } else {
          setFavorites(prev => prev.filter(fav => fav.id !== book.id));
        }
      }
    } catch {
    }
  };

  const isFavorite = (bookId) => {
    return favorites.some(fav => fav.id === bookId);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite, isLoading }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites должен использоваться внутри FavoritesProvider');
  }
  return context;
};
