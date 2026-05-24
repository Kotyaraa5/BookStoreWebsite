import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/admin';
import AdminLayout from './AdminLayout';

const LogsViewer = () => {
  const [logs, setLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    try {
      setIsLoading(true);
      const response = await adminApi.getLogs();
      if (response.data.success) {
        setLogs(response.data.data.data || []);
      }
    } catch (err) {
      setError('Ошибка загрузки логов');
    } finally {
      setIsLoading(false);
    }
  };

  const getActionLabel = (action) => {
    const labels = {
      'purchase': 'Покупка',
      'add_book': 'Добавление книги',
      'update_book': 'Обновление книги',
      'delete_book': 'Удаление книги',
      'login': 'Вход',
      'register': 'Регистрация',
      'logout': 'Выход',
    };
    return labels[action] || action;
  };

  const getActionBadge = (action) => {
    if (action.includes('purchase')) return 'success';
    if (action.includes('delete')) return 'danger';
    if (action.includes('add')) return 'info';
    if (action.includes('update')) return 'warning';
    return 'info';
  };

  return (
    <AdminLayout>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 className="admin-page-title">Логи активности</h1>
        <button className="admin-btn" onClick={loadLogs}>↻ Обновить</button>
      </div>

      {error && <div className="admin-error">{error}</div>}

      <div className="admin-card">
        {isLoading ? (
          <div className="admin-loading">Загрузка...</div>
        ) : logs.length === 0 ? (
          <p style={{ color: 'var(--color-text-light)' }}>Пока нет записей в логах</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Время</th>
                <th>Пользователь</th>
                <th>Действие</th>
                <th>Сущность</th>
                <th>Детали</th>
                <th>IP</th>
              </tr>
            </thead>
            <tbody>
              {logs.map(log => (
                <tr key={log.id}>
                  <td>{log.id}</td>
                  <td>{new Date(log.created_at).toLocaleString('ru-RU')}</td>
                  <td>{log.user?.name || 'Система'}</td>
                  <td>
                    <span className={`admin-badge ${getActionBadge(log.action)}`}>
                      {getActionLabel(log.action)}
                    </span>
                  </td>
                  <td>{log.entity_type ? `${log.entity_type} #${log.entity_id}` : '—'}</td>
                  <td>
                    {log.details ? (
                      <span style={{ fontSize: '13px', color: 'var(--color-text-light)' }}>
                        {Object.entries(log.details).map(([k, v]) => `${k}: ${v}`).join(', ').substring(0, 60)}
                        {Object.entries(log.details).join(', ').length > 60 ? '...' : ''}
                      </span>
                    ) : '—'}
                  </td>
                  <td style={{ fontSize: '13px', fontFamily: 'monospace' }}>{log.ip_address || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AdminLayout>
  );
};

export default LogsViewer;
