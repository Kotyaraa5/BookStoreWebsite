import axios from 'axios';

const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://1stzone.online/api/index.php/api'
  : 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 10000,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('readwell_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

let isLoggingOut = false;

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const { response, request, config } = error;
    
    if (response) {
      switch (response.status) {
        case 401:
          if (config.url === '/logout') {
            localStorage.removeItem('readwell_token');
            localStorage.removeItem('readwell_user');
            break;
          }
          if (!isLoggingOut) {
            isLoggingOut = true;
            localStorage.removeItem('readwell_token');
            localStorage.removeItem('readwell_user');
            window.dispatchEvent(new CustomEvent('auth:logout', { detail: 'Сессия истекла' }));
            setTimeout(() => { isLoggingOut = false; }, 1000);
          }
          break;
        case 403:
          break;
        case 404:
          break;
        case 422:
          break;
        case 500:
          break;
        default:
      }
    } else if (request) {
      window.dispatchEvent(new CustomEvent('api:network_error', { detail: 'Нет соединения с сервером' }));
    }
    
    return Promise.reject(error);
  }
);

export default api;
