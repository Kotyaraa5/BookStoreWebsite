import React, { useState, useEffect } from 'react';
import { booksApi } from '../../api';
import './CategorySidebar.css';

const CategorySidebar = ({ selectedCategory, onSelectCategory }) => {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setIsLoading(true);
      const response = await booksApi.getCategories();
      if (response.data.success) {
        setCategories(response.data.data.map(cat => cat.name));
      }
    } catch {
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <aside className="category-sidebar">
        <h2 className="category-title">Категории</h2>
        <div className="loading-categories">Загрузка...</div>
      </aside>
    );
  }

  return (
    <aside className="category-sidebar">
      <h2 className="category-title">Категории</h2>
      <ul className="category-list">
        <li 
          className={`category-item ${selectedCategory === 'all' ? 'active' : ''}`}
          onClick={() => onSelectCategory('all')}
        >
          <span className="category-radio"></span>
          <span className="category-name">Все категории</span>
        </li>
        {categories.map((category) => (
          <li 
            key={category}
            className={`category-item ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => onSelectCategory(category)}
          >
            <span className="category-radio"></span>
            <span className="category-name">{category}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default CategorySidebar;
