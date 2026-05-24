import React, { useState, useEffect } from 'react';
import './Toast.css';

const Toast = () => {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const handleNetworkError = (e) => {
      addToast(e.detail || 'Нет соединения с сервером', 'error');
    };

    const handleAuthLogout = (e) => {
      addToast(e.detail || 'Сессия истекла', 'warning');
    };

    window.addEventListener('api:network_error', handleNetworkError);
    window.addEventListener('auth:logout', handleAuthLogout);

    return () => {
      window.removeEventListener('api:network_error', handleNetworkError);
      window.removeEventListener('auth:logout', handleAuthLogout);
    };
  }, []);

  const addToast = (message, type = 'error') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 5000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map(toast => (
        <div 
          key={toast.id} 
          className={`toast toast-${toast.type}`}
          onClick={() => removeToast(toast.id)}
        >
          <span className="toast-message">{toast.message}</span>
          <button className="toast-close">&times;</button>
        </div>
      ))}
    </div>
  );
};

export default Toast;
