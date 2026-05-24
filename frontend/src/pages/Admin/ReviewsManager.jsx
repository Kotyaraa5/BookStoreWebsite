import React, { useState, useEffect } from 'react';
import { reviewsApi } from '../../api';
import AdminLayout from './AdminLayout';

const ReviewsManager = () => {
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    try {
      setIsLoading(true);
      const response = await reviewsApi.getAll();
      if (response.data.success) {
        setReviews(response.data.data);
      }
    } catch {
      setError('Ошибка загрузки отзывов');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить этот отзыв?')) return;
    try {
      await reviewsApi.delete(id);
      setReviews((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      alert('Ошибка удаления отзыва');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} style={{ color: i < rating ? '#C67300' : '#ddd', marginRight: 2 }}>
        ★
      </span>
    ));
  };

  return (
    <AdminLayout>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 className="admin-page-title">Управление отзывами</h1>
      </div>

      {error && <div className="admin-error" style={{ marginBottom: '20px' }}>{error}</div>}

      {isLoading ? (
        <div className="admin-loading">Загрузка...</div>
      ) : (
        <div className="admin-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Книга</th>
                <th>Пользователь</th>
                <th>Оценка</th>
                <th>Текст</th>
                <th>Дата</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {reviews.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '30px' }}>
                    Нет отзывов
                  </td>
                </tr>
              ) : (
                reviews.map((review) => (
                  <tr key={review.id}>
                    <td>{review.id}</td>
                    <td>{review.book?.title || '—'}</td>
                    <td>{review.user?.name || '—'}</td>
                    <td>{renderStars(review.rating)}</td>
                    <td style={{ maxWidth: '300px', wordBreak: 'break-word' }}>
                      {review.comment || '—'}
                    </td>
                    <td>{formatDate(review.created_at)}</td>
                    <td>
                      <button
                        className="admin-btn danger"
                        onClick={() => handleDelete(review.id)}
                      >
                        Удалить
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </AdminLayout>
  );
};

export default ReviewsManager;
