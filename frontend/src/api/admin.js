import api from './api';

export const adminApi = {
  getDashboard: () => api.get('/admin/dashboard'),
  getLogs: () => api.get('/admin/logs'),
  getUsers: () => api.get('/admin/users'),
  
  createBook: (formData) => api.post('/admin/books', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  updateBook: (id, formData) => api.post(`/admin/books/${id}?_method=PUT`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  deleteBook: (id) => api.delete(`/admin/books/${id}`),
};
