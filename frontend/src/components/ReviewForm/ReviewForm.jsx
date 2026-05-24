import React, { useState, useEffect } from 'react';
import './ReviewForm.css';

const ReviewForm = ({ onSubmit, initialData = null }) => {
  const [rating, setRating] = useState(initialData?.rating || 0);
  const [comment, setComment] = useState(initialData?.comment || '');
  const [hoveredRating, setHoveredRating] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData) {
      setRating(initialData.rating || 0);
      setComment(initialData.comment || '');
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (rating === 0) {
      setError('Поставьте оценку');
      return;
    }

    onSubmit({ rating, comment: comment.trim() || null });
  };

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      <h4 className="review-form-title">
        {initialData ? 'Редактировать отзыв' : 'Оставить отзыв'}
      </h4>

      <div className="review-stars-input">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={`review-star-btn ${(hoveredRating || rating) >= star ? 'active' : ''}`}
            onMouseEnter={() => setHoveredRating(star)}
            onMouseLeave={() => setHoveredRating(0)}
            onClick={() => setRating(star)}
          >
            ★
          </button>
        ))}
        <span className="review-rating-label">
          {rating > 0 ? `${rating} из 5` : 'Выберите оценку'}
        </span>
      </div>

      {error && <div className="review-error">{error}</div>}

      <textarea
        className="review-textarea"
        placeholder="Напишите ваш отзыв (необязательно)"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        maxLength={1000}
        rows={4}
      />

      <button type="submit" className="review-submit-btn">
        {initialData ? 'Сохранить изменения' : 'Отправить отзыв'}
      </button>
    </form>
  );
};

export default ReviewForm;
