import React, { useState, useEffect } from 'react';
import { booksApi } from '../../api';
import CategorySidebar from '../../components/CategorySidebar/CategorySidebar';
import BookCard from '../../components/BookCard/BookCard';
import './Shop.css';

const Shop = () => {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [recommendationsOpen, setRecommendationsOpen] = useState(true);
  const [newArrivalsOpen, setNewArrivalsOpen] = useState(true);
  const [allCatalogOpen, setAllCatalogOpen] = useState(true);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      setIsLoading(true);
      const response = await booksApi.getAll({ per_page: 100 });
      if (response.data.success) {
        setBooks(response.data.data.data || []);
      }
    } catch {
    } finally {
      setIsLoading(false);
    }
  };

  const recommendedBooks = books.filter(book => book.is_recommended);
  const newBooks = books.filter(book => book.is_new);

  const filterBooks = (bookList) => {
    return bookList.filter(book => {
      const matchesCategory = selectedCategory === 'all' || book.category === selectedCategory;
      const matchesSearch = !searchQuery || 
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  };

  const filteredRecommendedBooks = filterBooks(recommendedBooks);
  const filteredNewBooks = filterBooks(newBooks);
  const filteredAllBooks = filterBooks(books);

  if (isLoading) {
    return (
      <div className="shop-page">
        <div className="shop-container">
          <div className="loading-message">Загрузка книг...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="shop-page">
      <div className="shop-container">
        <CategorySidebar 
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <main className="shop-main">
          <div className="search-section">
            <div className="search-input-wrapper">
              <img src="/images/svg/search.svg" alt="Поиск" className="search-icon" />
              <input
                type="text"
                className="search-input"
                placeholder="Введите название книги"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <section className="recommendations-section">
            <div className="section-header">
              <h2 className="section-title">Вам может понравиться</h2>
              <span 
                className={`toggle-icon ${!recommendationsOpen ? 'collapsed' : ''}`}
                onClick={() => setRecommendationsOpen(!recommendationsOpen)}
              >
                ▼
              </span>
            </div>
            {recommendationsOpen && (
              <div className="books-grid">
                {filteredRecommendedBooks.map(book => (
                  <BookCard 
                    key={book.id} 
                    book={book}
                  />
                ))}
              </div>
            )}
          </section>

          <section className="new-arrivals-section">
            <div className="section-header">
              <h2 className="section-title">Популярные новинки</h2>
              <span 
                className={`toggle-icon ${!newArrivalsOpen ? 'collapsed' : ''}`}
                onClick={() => setNewArrivalsOpen(!newArrivalsOpen)}
              >
                ▼
              </span>
            </div>
            {newArrivalsOpen && (
              <div className="books-grid">
                {filteredNewBooks.map(book => (
                  <BookCard 
                    key={book.id} 
                    book={book}
                  />
                ))}
              </div>
            )}
          </section>

          <section className="all-catalog-section">
            <div className="section-header">
              <h2 className="section-title">Весь каталог</h2>
              <span 
                className={`toggle-icon ${!allCatalogOpen ? 'collapsed' : ''}`}
                onClick={() => setAllCatalogOpen(!allCatalogOpen)}
              >
                ▼
              </span>
            </div>
            {allCatalogOpen && (
              <div className="books-grid">
                {filteredAllBooks.map(book => (
                  <BookCard 
                    key={book.id} 
                    book={book}
                  />
                ))}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
};

export default Shop;
