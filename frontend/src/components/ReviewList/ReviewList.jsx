import React from 'react';
import './ReviewList.css';

const ReviewList = ({ reviews, currentUser, onEdit, onDelete }) => {
  if (!reviews || reviews.length === 0) {
    return (
      <div className="review-list-empty">
        <p>Пока нет отзывов</p>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className="review-list">
      {reviews.map((review) => {
        const isOwner = currentUser && review.user_id === currentUser.id;

        return (
          <div key={review.id} className="review-item">
            <div className="review-header">
              <div className="review-author">
                {review.user?.avatar ? (
                  <img
                    src={review.user.avatar}
                    alt={review.user.name}
                    className="review-avatar"
                  />
                ) : (
                  <div className="review-avatar-placeholder">
                    {review.user?.name?.charAt(0)?.toUpperCase() || '?'}
                  </div>
                )}
                <span className="review-name">{review.user?.name || 'Аноним'}</span>
              </div>
              <span className="review-date">{formatDate(review.created_at)}</span>
            </div>

            <div className="review-rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={`review-star ${star <= review.rating ? 'filled' : ''}`}
                >
                  ★
                </span>
              ))}
            </div>

            {review.comment && (
              <p className="review-comment">{review.comment}</p>
            )}

            {isOwner && (
              <div className="review-actions">
                <button
                  className="review-action-btn"
                  onClick={() => onEdit && onEdit(review)}
                >
                  Редактировать
                </button>
                <button
                  className="review-action-btn danger"
                  onClick={() => onDelete && onDelete(review.id)}
                >
                  Удалить
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ReviewList;
