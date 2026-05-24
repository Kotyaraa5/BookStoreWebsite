import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../../context/FavoritesContext';
import { usePurchases } from '../../context/PurchasesContext';
import './BookCard.css';

const BookCard = ({ book, showStatus = false, showActions = true, showFavorite = true, showPurchaseActions = false, onConfirmDelivery, onReadBook, isFavoriteSection = false }) => {
  const { toggleFavorite, isFavorite } = useFavorites();
  const { isPurchased, getPurchaseStatus } = usePurchases();

  const bookId = book.bookId || book.id;
  const bookType = book.type;
  const isBookFavorite = isFavorite(bookId);
  const isMyBooks = showPurchaseActions || showStatus;
  const isShop = !isFavoriteSection && !isMyBooks;
  const isOnlinePurchased = isPurchased(bookId, 'online');
  const isHardcoverPurchased = isPurchased(bookId, 'hardcover');

  let displayStatus = null;

  if (isShop) {
    displayStatus = null;
  } else if (isFavoriteSection) {
    if (isOnlinePurchased) {
      displayStatus = 'online';
    } else if (isHardcoverPurchased) {
      displayStatus = getPurchaseStatus(bookId, 'hardcover');
    }
  } else {
    displayStatus = book.purchaseStatus || (bookType ? getPurchaseStatus(bookId, bookType) : getPurchaseStatus(bookId));
  }

  const isBookPurchased = displayStatus !== null;
  const purchaseStatus = displayStatus;
  const quantity = book.quantity || 1;

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(book);
  };

  return (
    <Link to={`/book/${bookId}`} className="book-card-link">
      <div className="book-card">
        <div className="book-cover-wrapper">
          {book.cover ? (
            <img 
              src={book.cover} 
              alt={book.title}
              className="book-cover"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
          ) : null}
          <div className="book-cover-placeholder" style={{ display: book.cover ? 'none' : 'flex' }}>
            <span>Загрузите<br/>обложку</span>
          </div>
          
          {showFavorite && (
            <button 
              className={`favorite-btn ${isBookFavorite ? 'active' : ''}`}
              onClick={handleFavoriteClick}
              title={isBookFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
            >
              <img 
                src="/images/svg/mark.svg" 
                alt="Избранное" 
                className="favorite-icon"
              />
            </button>
          )}
        </div>
        
        <div className="book-info">
          <h3 className="book-title">{book.title}</h3>
          <p className="book-author">{book.author}</p>
          
          {purchaseStatus === 'shipping' && quantity > 1 && (
            <p className="book-quantity">Количество: {quantity} шт.</p>
          )}
          
          {isFavoriteSection ? (
            isOnlinePurchased && onReadBook ? (
              <div className="book-purchase-actions">
                <button 
                  className="purchase-action-btn"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onReadBook(book);
                  }}
                >
                  Читать
                </button>
              </div>
            ) : isOnlinePurchased ? (
              <span className="purchase-action-btn delivered">Читать</span>
            ) : (
              <p className="book-price">{book.onlinePrice} ₽</p>
            )
          ) : isShop ? (
            <p className={`book-price ${isOnlinePurchased ? 'purchased-online' : ''}`}>
              {isOnlinePurchased ? book.hardcoverPrice : book.onlinePrice} ₽
            </p>
          ) : (
            isBookPurchased && purchaseStatus ? (
              <div className="book-purchase-actions">
                {purchaseStatus === 'online' && onReadBook && (
                  <button 
                    className="purchase-action-btn"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onReadBook(book);
                    }}
                  >
                    Читать
                  </button>
                )}
                {purchaseStatus === 'online' && !onReadBook && (
                  <span className="purchase-action-btn delivered">Читать</span>
                )}
                {purchaseStatus === 'shipping' && onConfirmDelivery && (
                  <button 
                    className="purchase-action-btn"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onConfirmDelivery();
                    }}
                  >
                    Подтвердить доставку
                  </button>
                )}
                {purchaseStatus === 'shipping' && !onConfirmDelivery && (
                  <span className="purchase-action-btn delivered">В доставке</span>
                )}
                {purchaseStatus === 'delivered' && (
                  <span className="purchase-action-btn delivered">Доставлено</span>
                )}
              </div>
            ) : (
              <p className="book-price">{book.onlinePrice} ₽</p>
            )
          )}
        </div>
      </div>
    </Link>
  );
};

export default BookCard;
