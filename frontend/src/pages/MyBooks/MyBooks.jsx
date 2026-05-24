import React, { useMemo, useState } from 'react';
import { useFavorites } from '../../context/FavoritesContext';
import { usePurchases } from '../../context/PurchasesContext';
import BookCard from '../../components/BookCard/BookCard';
import './MyBooks.css';

const MyBooks = () => {
  const { favorites } = useFavorites();
  const { purchases, updatePurchaseStatus } = usePurchases();
  
  const [onlineOpen, setOnlineOpen] = useState(true);
  const [shippingOpen, setShippingOpen] = useState(true);
  const [deliveredOpen, setDeliveredOpen] = useState(true);

  const purchasedBooks = useMemo(() => {
    const books = [];
    purchases.forEach(purchase => {
      if (purchase.items && Array.isArray(purchase.items)) {
        purchase.items.forEach(item => {
          books.push({
            ...item,
            ...item.book,
            purchaseId: purchase.id,
            purchaseType: purchase.type,
            purchaseDate: purchase.created_at,
            quantity: item.quantity || 1,
            purchaseStatus: purchase.status,
          });
        });
      }
    });
    return books;
  }, [purchases]);

  const onlineBooks = useMemo(() => 
    purchasedBooks.filter(book => book.purchaseStatus === 'online'),
    [purchasedBooks]
  );

  const shippingBooks = useMemo(() => 
    purchasedBooks.filter(book => book.purchaseStatus === 'shipping'),
    [purchasedBooks]
  );

  const deliveredBooks = useMemo(() => 
    purchasedBooks.filter(book => book.purchaseStatus === 'delivered'),
    [purchasedBooks]
  );

  const handleConfirmDelivery = (purchaseId) => {
    updatePurchaseStatus(purchaseId, 'delivered');
  };

  const handleReadBook = (book) => {
    const pdfUrl = book.pdf_file || `/books/${book.id}.pdf`;
    if (pdfUrl) {
      window.open(pdfUrl, '_blank');
    } else {
      alert('PDF-файл книги пока недоступен');
    }
  };

  return (
    <div className="mybooks-page">
      <div className="mybooks-container">
        <div className="mybooks-content">
          {/* Левая колонка - Избранное */}
          <div className="favorites-section">
            <h2 className="section-title">Избранное</h2>
            {favorites.length === 0 ? (
              <div className="empty-state">
                <p>У вас пока нет избранных книг</p>
              </div>
            ) : (
              <div className="favorites-grid">
                {favorites.map(book => (
                  <BookCard
                    key={book.id}
                    book={book}
                    isFavoriteSection={true}
                    showActions={false}
                    onReadBook={handleReadBook}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Правая колонка - Мои книги */}
          <div className="purchases-section">
            {/* Электронные книги */}
            <section className="status-section">
              <div className="section-header" onClick={() => setOnlineOpen(!onlineOpen)}>
                <h3 className="status-title">Электронные книги</h3>
                <span className={`toggle-icon ${!onlineOpen ? 'collapsed' : ''}`}>▼</span>
              </div>
              {onlineOpen && (
                <div className="books-grid">
                  {onlineBooks.length === 0 ? (
                    <p className="empty-text">Нет электронных книг</p>
                  ) : (
                    onlineBooks.map(book => (
                      <BookCard 
                        key={`${book.purchaseId}-${book.id}`}
                        book={book}
                        showPurchaseActions={true}
                        onReadBook={handleReadBook}
                      />
                    ))
                  )}
                </div>
              )}
            </section>

            {/* В доставке */}
            <section className="status-section">
              <div className="section-header" onClick={() => setShippingOpen(!shippingOpen)}>
                <h3 className="status-title">В доставке</h3>
                <span className={`toggle-icon ${!shippingOpen ? 'collapsed' : ''}`}>▼</span>
              </div>
              {shippingOpen && (
                <div className="books-grid">
                  {shippingBooks.length === 0 ? (
                    <p className="empty-text">Нет книг в доставке</p>
                  ) : (
                    shippingBooks.map(book => (
                      <BookCard 
                        key={`${book.purchaseId}-${book.id}`}
                        book={book}
                        showPurchaseActions={true}
                        onConfirmDelivery={() => handleConfirmDelivery(book.purchaseId)}
                      />
                    ))
                  )}
                </div>
              )}
            </section>

            {/* Доставленные */}
            <section className="status-section">
              <div className="section-header" onClick={() => setDeliveredOpen(!deliveredOpen)}>
                <h3 className="status-title">Доставлено</h3>
                <span className={`toggle-icon ${!deliveredOpen ? 'collapsed' : ''}`}>▼</span>
              </div>
              {deliveredOpen && (
                <div className="books-grid">
                  {deliveredBooks.length === 0 ? (
                    <p className="empty-text">Нет доставленных книг</p>
                  ) : (
                    deliveredBooks.map(book => (
                      <BookCard 
                        key={`${book.purchaseId}-${book.id}`}
                        book={book}
                        showPurchaseActions={true}
                      />
                    ))
                  )}
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyBooks;
