import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { booksApi, reviewsApi, normalizeStorageUrl } from '../../api';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { usePurchases } from '../../context/PurchasesContext';
import ReviewForm from '../../components/ReviewForm/ReviewForm';
import ReviewList from '../../components/ReviewList/ReviewList';
import './BookDetails.css';

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart, cartItems } = useCart();
  const { isPurchased } = usePurchases();
  const [book, setBook] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedType, setSelectedType] = useState('online');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const [reviews, setReviews] = useState([]);
  const [userReview, setUserReview] = useState(null);
  const [isEditingReview, setIsEditingReview] = useState(false);
  const [reviewsLoading, setReviewsLoading] = useState(false);

  const isOnlinePurchased = isPurchased(parseInt(id), 'online');
  const isAnyPurchased = isPurchased(parseInt(id));

  useEffect(() => {
    loadBook();
    loadReviews();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const loadBook = async () => {
    try {
      setIsLoading(true);
      const response = await booksApi.getById(id);
      if (response.data.success) {
        setBook(response.data.data);
      } else {
        navigate('/shop');
      }
    } catch (err) {
      navigate('/shop');
    } finally {
      setIsLoading(false);
    }
  };

  const loadReviews = async () => {
    try {
      setReviewsLoading(true);
      const response = await reviewsApi.getByBookId(id);
      if (response.data.success) {
        const allReviews = response.data.data;
        setReviews(allReviews);
        if (user) {
          const own = allReviews.find((r) => r.user_id === user.id);
          setUserReview(own || null);
        }
      }
    } catch {
    } finally {
      setReviewsLoading(false);
    }
  };

  const handleCreateReview = async (data) => {
    try {
      const response = await reviewsApi.create(id, data);
      if (response.data.success) {
        setUserReview(response.data.data);
        setReviews((prev) => [response.data.data, ...prev]);
        await loadBook();
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Ошибка отправки отзыва');
    }
  };

  const handleUpdateReview = async (data) => {
    if (!userReview) return;
    try {
      const response = await reviewsApi.update(userReview.id, data);
      if (response.data.success) {
        const updated = response.data.data;
        setUserReview(updated);
        setReviews((prev) =>
          prev.map((r) => (r.id === updated.id ? updated : r))
        );
        setIsEditingReview(false);
        await loadBook();
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Ошибка обновления отзыва');
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm('Удалить отзыв?')) return;
    try {
      const response = await reviewsApi.delete(reviewId);
      if (response.data.success) {
        setUserReview(null);
        setReviews((prev) => prev.filter((r) => r.id !== reviewId));
        await loadBook();
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Ошибка удаления отзыва');
    }
  };

  if (isLoading) {
    return (
      <div className="book-details-page">
        <div className="loading-message">Загрузка книги...</div>
      </div>
    );
  }

  if (!book) {
    return null;
  }

  const images = book.images || [book.cover];
  const isInCart = cartItems.some(
    (item) => item.book_id === book.id && item.type === selectedType
  );

  const nextImage = () => {
    setSelectedImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setSelectedImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const renderRating = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <span key={i} className="star filled">
            ★
          </span>
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <span key={i} className="star filled">
            ★
          </span>
        );
      } else {
        stars.push(<span key={i} className="star">★</span>);
      }
    }

    return stars;
  };

  const handleAddToCart = () => {
    addToCart(book, selectedType);
  };

  const handleReadBook = () => {
    const pdfUrl =
      normalizeStorageUrl(book.pdf_file) || `/books/${book.id}.pdf`;
    if (pdfUrl) {
      window.open(pdfUrl, '_blank');
    } else {
      alert('PDF-файл книги пока недоступен');
    }
  };

  const getCurrentPrice = () => {
    return selectedType === 'online' ? book.onlinePrice : book.hardcoverPrice;
  };

  const canReview = user && isAnyPurchased;

  return (
    <div className="book-details-page">
      <div className="book-details-container">
        {/* Секция с изображениями - Слайдер */}
        <div className="book-images-section">
          <div className="slider-container">
            {/* Кнопка назад */}
            {images.length > 1 && (
              <button
                className="slider-btn slider-btn-prev"
                onClick={prevImage}
                aria-label="Предыдущее изображение"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M15 18L9 12L15 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            )}

            {/* Окно слайдера */}
            <div className="slider-window">
              {images.map((image, index) => (
                <div
                  key={index}
                  className={`slider-slide ${selectedImageIndex === index ? 'active' : ''}`}
                >
                  {image ? (
                    <img
                      src={image}
                      alt={`${book.title} - ${index + 1}`}
                      className="slider-image"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.style.display = 'none';
                      }}
                    />
                  ) : (
                    <div className="image-placeholder">
                      <span>
                        Нет
                        <br />
                        изображения
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Кнопка вперед */}
            {images.length > 1 && (
              <button
                className="slider-btn slider-btn-next"
                onClick={nextImage}
                aria-label="Следующее изображение"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9 18L15 12L9 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            )}

            {/* Индикаторы (точки) */}
            {images.length > 1 && (
              <div className="slider-dots">
                {images.map((_, index) => (
                  <button
                    key={index}
                    className={`slider-dot ${selectedImageIndex === index ? 'active' : ''}`}
                    onClick={() => setSelectedImageIndex(index)}
                    aria-label={`Перейти к изображению ${index + 1}`}
                  />
                ))}
              </div>
            )}

            {/* Счетчик изображений */}
            {images.length > 1 && (
              <div className="slider-counter">
                {selectedImageIndex + 1} / {images.length}
              </div>
            )}
          </div>
        </div>

        {/* Секция с информацией */}
        <div className="book-info-section">
          <h1 className="book-title">{book.title}</h1>
          <p className="book-author">{book.author}</p>

          {/* Рейтинг */}
          <div className="book-rating">
            <div className="stars">{renderRating(book.rating || 0)}</div>
            <span className="rating-value">
              {book.rating ? parseFloat(book.rating).toFixed(1) : '0.0'}
            </span>
          </div>

          {/* Мета-информация */}
          <div className="book-meta">
            <div className="meta-item">
              <span className="meta-label">Категория</span>
              <span className="meta-value">{book.category}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Страниц</span>
              <span className="meta-value">{book.pages || '-'}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Год издания</span>
              <span className="meta-value">{book.year || '-'}</span>
            </div>
          </div>

          {/* Описание */}
          <div className="book-description">
            <h3 className="description-title">Описание</h3>
            <p>{book.description || 'Описание отсутствует'}</p>
          </div>

          {/* Выбор типа книги */}
          <div className="book-type-section">
            <h3 className="type-title">Выберите формат:</h3>
            <div className="type-options">
              <div
                className={`type-option ${selectedType === 'online' ? 'selected' : ''}`}
                onClick={() => setSelectedType('online')}
              >
                <div className="type-option-header">
                  <div className="type-radio">
                    <div className="type-radio-inner"></div>
                  </div>
                  <span className="type-name">Электронная книга</span>
                </div>
                <div className="type-price">{book.onlinePrice} ₽</div>
              </div>

              <div
                className={`type-option ${selectedType === 'hardcover' ? 'selected' : ''}`}
                onClick={() => setSelectedType('hardcover')}
              >
                <div className="type-option-header">
                  <div className="type-radio">
                    <div className="type-radio-inner"></div>
                  </div>
                  <span className="type-name">Бумажная книга</span>
                </div>
                <div className="type-price">{book.hardcoverPrice} ₽</div>
              </div>
            </div>
          </div>

          {/* Секция покупки */}
          <div className="book-purchase-section">
            <div className="price-display">
              <span className="current-price">{getCurrentPrice()}</span>
              <span className="price-currency">₽</span>
            </div>

            {selectedType === 'online' && isOnlinePurchased ? (
              <button
                className="buy-button read-book-btn"
                onClick={handleReadBook}
              >
                Читать книгу
              </button>
            ) : (
              <button
                className="buy-button"
                onClick={handleAddToCart}
                disabled={isInCart}
              >
                {isInCart ? 'Уже в корзине' : 'Купить'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Секция отзывов */}
      <div className="book-reviews-section">
        <h2 className="reviews-title">Отзывы</h2>

        {canReview && !userReview && (
          <ReviewForm onSubmit={handleCreateReview} />
        )}

        {canReview && userReview && !isEditingReview && (
          <div className="user-review-info">
            <p>Вы уже оставили отзыв</p>
            <button
              className="review-edit-btn"
              onClick={() => setIsEditingReview(true)}
            >
              Редактировать отзыв
            </button>
          </div>
        )}

        {canReview && userReview && isEditingReview && (
          <ReviewForm
            onSubmit={handleUpdateReview}
            initialData={{
              rating: userReview.rating,
              comment: userReview.comment,
            }}
          />
        )}

        {!canReview && user && (
          <div className="reviews-notice">
            <p>Купите книгу, чтобы оставить отзыв</p>
          </div>
        )}

        {reviewsLoading ? (
          <div className="reviews-loading">Загрузка отзывов...</div>
        ) : (
          <ReviewList
            reviews={reviews}
            currentUser={user}
            onEdit={(review) => {
              setUserReview(review);
              setIsEditingReview(true);
            }}
            onDelete={handleDeleteReview}
          />
        )}
      </div>
    </div>
  );
};

export default BookDetails;
