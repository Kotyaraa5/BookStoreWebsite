import api from './api';

export const normalizeStorageUrl = (url) => {
  if (!url) return null;
  return url
    .replace('/index.php/storage/', '/storage/')
    .replace('/api/storage/', '/storage/');
};

export const normalizeBook = (book) => {
  if (!book) return book;
  return {
    ...book,
    onlinePrice: book.online_price,
    hardcoverPrice: book.hardcover_price,
    isRecommended: book.is_recommended,
    isNew: book.is_new,
    category: book.category?.name || book.category,
  };
};

export const booksApi = {
  getAll: async (params = {}) => {
    const response = await api.get('/books', { params });
    if (response.data?.data?.data) {
      response.data.data.data = response.data.data.data.map(normalizeBook);
    }
    return response;
  },
  getById: async (id) => {
    const response = await api.get(`/books/${id}`);
    if (response.data?.data) {
      response.data.data = normalizeBook(response.data.data);
    }
    return response;
  },
  getCategories: () => api.get('/categories'),
};

export const favoritesApi = {
  getAll: () => api.get('/favorites'),
  toggle: (bookId) => api.post('/favorites/toggle', { book_id: bookId }),
  check: (bookId) => api.get(`/favorites/check/${bookId}`),
};

export const cartApi = {
  getAll: () => api.get('/cart'),
  add: (data) => api.post('/cart/add', data),
  update: (id, quantity) => api.put(`/cart/${id}`, { quantity }),
  remove: (id) => api.delete(`/cart/${id}`),
  clear: () => api.delete('/cart'),
};

export const purchasesApi = {
  getAll: () => api.get('/purchases'),
  create: (data) => api.post('/purchases', data),
  updateStatus: (id, status) => api.put(`/purchases/${id}/status`, { status }),
};

export const reviewsApi = {
  getByBookId: (bookId) => api.get(`/books/${bookId}/reviews`),
  create: (bookId, data) => api.post(`/books/${bookId}/reviews`, data),
  update: (id, data) => api.put(`/reviews/${id}`, data),
  delete: (id) => api.delete(`/admin/reviews/${id}`),
  getAll: () => api.get('/admin/reviews'),
};

export const uploadApi = {
  upload: (file, type) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);
    return api.post('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  delete: (path) => api.delete('/upload', { data: { path } }),
};
