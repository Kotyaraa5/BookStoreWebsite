import React, { useState, useEffect } from 'react';
import { booksApi } from '../../api';
import { adminApi } from '../../api/admin';
import AdminLayout from './AdminLayout';

const BooksManager = () => {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category_id: '',
    online_price: '',
    hardcover_price: '',
    rating: '',
    description: '',
    pages: '',
    year: '',
    is_recommended: false,
    is_new: false,
  });
  const [coverFile, setCoverFile] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    loadBooks();
    loadCategories();
  }, []);

  const loadBooks = async () => {
    try {
      setIsLoading(true);
      const response = await booksApi.getAll({ per_page: 1000 });
      if (response.data.success) {
        setBooks(response.data.data.data || []);
      }
    } catch {
    } finally {
      setIsLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const response = await booksApi.getCategories();
      if (response.data.success) {
        setCategories(response.data.data);
      }
    } catch {
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const data = new FormData();
    Object.keys(formData).forEach(key => {
      if (key === 'is_recommended' || key === 'is_new') {
        data.append(key, formData[key] ? 1 : 0);
      } else {
        data.append(key, formData[key]);
      }
    });
    if (coverFile) data.append('cover', coverFile);
    if (pdfFile) data.append('pdf', pdfFile);

    try {
      if (editingBook) {
        await adminApi.updateBook(editingBook.id, data);
      } else {
        await adminApi.createBook(data);
      }
      setShowModal(false);
      setEditingBook(null);
      resetForm();
      loadBooks();
    } catch (err) {
      setError(err.response?.data?.message || 'Ошибка сохранения книги');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить книгу?')) return;
    try {
      await adminApi.deleteBook(id);
      loadBooks();
    } catch (err) {
      alert('Ошибка удаления книги');
    }
  };

  const openEditModal = (book) => {
    setEditingBook(book);
    setFormData({
      title: book.title,
      author: book.author,
      category_id: book.category_id || '',
      online_price: book.online_price,
      hardcover_price: book.hardcover_price,
      rating: book.rating,
      description: book.description,
      pages: book.pages,
      year: book.year,
      is_recommended: book.is_recommended,
      is_new: book.is_new,
    });
    setCoverFile(null);
    setPdfFile(null);
    setShowModal(true);
  };

  const openCreateModal = () => {
    setEditingBook(null);
    resetForm();
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      author: '',
      category_id: '',
      online_price: '',
      hardcover_price: '',
      rating: '',
      description: '',
      pages: '',
      year: '',
      is_recommended: false,
      is_new: false,
    });
    setCoverFile(null);
    setPdfFile(null);
    setError('');
  };

  return (
    <AdminLayout>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 className="admin-page-title">Управление книгами</h1>
        <button className="admin-btn" onClick={openCreateModal}>
          + Добавить книгу
        </button>
      </div>

      {isLoading ? (
        <div className="admin-loading">Загрузка...</div>
      ) : (
        <div className="admin-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Обложка</th>
                <th>Название</th>
                <th>Автор</th>
                <th>Цена онлайн</th>
                <th>Цена бумажная</th>
                <th>Категория</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {books.map(book => (
                <tr key={book.id}>
                  <td>{book.id}</td>
                  <td>
                    {book.cover && (
                      <img src={book.cover} alt={book.title} style={{ width: '40px', height: '56px', objectFit: 'cover', borderRadius: '4px' }} />
                    )}
                  </td>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.online_price} ₽</td>
                  <td>{book.hardcover_price} ₽</td>
                  <td>{book.category?.name || '—'}</td>
                  <td>
                    <div className="admin-actions">
                      <button className="admin-btn secondary" onClick={() => openEditModal(book)}>
                        Редактировать
                      </button>
                      <button className="admin-btn danger" onClick={() => handleDelete(book.id)}>
                        Удалить
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="admin-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h2 className="admin-modal-title">
                {editingBook ? 'Редактировать книгу' : 'Добавить книгу'}
              </h2>
              <button className="admin-modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>

            {error && <div className="admin-error" style={{ marginBottom: '20px' }}>{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="admin-form-row">
                <div className="admin-form-group">
                  <label className="admin-form-label">Название *</label>
                  <input className="admin-form-input" name="title" value={formData.title} onChange={handleInputChange} required />
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Автор *</label>
                  <input className="admin-form-input" name="author" value={formData.author} onChange={handleInputChange} required />
                </div>
              </div>

              <div className="admin-form-row">
                <div className="admin-form-group">
                  <label className="admin-form-label">Категория *</label>
                  <select className="admin-form-select" name="category_id" value={formData.category_id} onChange={handleInputChange} required>
                    <option value="">Выберите категорию</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Рейтинг</label>
                  <input className="admin-form-input" type="number" step="0.1" min="0" max="5" name="rating" value={formData.rating} onChange={handleInputChange} />
                </div>
              </div>

              <div className="admin-form-row">
                <div className="admin-form-group">
                  <label className="admin-form-label">Цена онлайн *</label>
                  <input className="admin-form-input" type="number" name="online_price" value={formData.online_price} onChange={handleInputChange} required />
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Цена бумажная *</label>
                  <input className="admin-form-input" type="number" name="hardcover_price" value={formData.hardcover_price} onChange={handleInputChange} required />
                </div>
              </div>

              <div className="admin-form-row">
                <div className="admin-form-group">
                  <label className="admin-form-label">Страниц</label>
                  <input className="admin-form-input" type="number" name="pages" value={formData.pages} onChange={handleInputChange} />
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Год</label>
                  <input className="admin-form-input" type="number" name="year" value={formData.year} onChange={handleInputChange} />
                </div>
              </div>

              <div className="admin-form-group full">
                <label className="admin-form-label">Описание *</label>
                <textarea className="admin-form-textarea" name="description" value={formData.description} onChange={handleInputChange} required />
              </div>

              <div className="admin-form-row">
                <div className="admin-form-group">
                  <label className="admin-form-label">
                    <input type="checkbox" name="is_recommended" checked={formData.is_recommended} onChange={handleInputChange} />
                    {' '}Рекомендуемая
                  </label>
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">
                    <input type="checkbox" name="is_new" checked={formData.is_new} onChange={handleInputChange} />
                    {' '}Новинка
                  </label>
                </div>
              </div>

              <div className="admin-form-row">
                <div className="admin-form-group">
                  <label className="admin-form-label">Обложка (JPG/PNG)</label>
                  <input type="file" accept="image/*" onChange={e => setCoverFile(e.target.files[0])} />
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">PDF файл</label>
                  <input type="file" accept=".pdf" onChange={e => setPdfFile(e.target.files[0])} />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                <button type="submit" className="admin-btn">
                  {editingBook ? 'Сохранить' : 'Создать'}
                </button>
                <button type="button" className="admin-btn secondary" onClick={() => setShowModal(false)}>
                  Отмена
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default BooksManager;
