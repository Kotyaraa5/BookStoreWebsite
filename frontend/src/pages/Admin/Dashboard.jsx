import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/admin';
import AdminLayout from './AdminLayout';
import DeliveryMap from '../../components/DeliveryMap/DeliveryMap';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [mapModal, setMapModal] = useState(null);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setIsLoading(true);
      const response = await adminApi.getDashboard();
      if (response.data.success) {
        setStats(response.data.data);
      }
    } catch (err) {
      setError('Ошибка загрузки статистики');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="admin-loading">Загрузка...</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <h1 className="admin-page-title">Dashboard</h1>
      
      {error && <div className="admin-error">{error}</div>}

      <div className="admin-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div className="admin-card">
          <div style={{ fontSize: '14px', color: 'var(--color-text-light)', marginBottom: '8px' }}>Всего книг</div>
          <div style={{ fontSize: '36px', fontWeight: 'bold', color: 'var(--color-primary)' }}>{stats?.total_books || 0}</div>
        </div>
        <div className="admin-card">
          <div style={{ fontSize: '14px', color: 'var(--color-text-light)', marginBottom: '8px' }}>Пользователей</div>
          <div style={{ fontSize: '36px', fontWeight: 'bold', color: 'var(--color-primary)' }}>{stats?.total_users || 0}</div>
        </div>
        <div className="admin-card">
          <div style={{ fontSize: '14px', color: 'var(--color-text-light)', marginBottom: '8px' }}>Заказов</div>
          <div style={{ fontSize: '36px', fontWeight: 'bold', color: 'var(--color-primary)' }}>{stats?.total_purchases || 0}</div>
        </div>
        <div className="admin-card">
          <div style={{ fontSize: '14px', color: 'var(--color-text-light)', marginBottom: '8px' }}>Выручка</div>
          <div style={{ fontSize: '36px', fontWeight: 'bold', color: 'var(--color-primary)' }}>{stats?.total_revenue || 0} ₽</div>
        </div>
      </div>

      <div className="admin-card">
        <h2 className="admin-card-title">Последние заказы</h2>
        {stats?.recent_purchases?.length > 0 ? (
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Пользователь</th>
                <th>Сумма</th>
                <th>Тип</th>
                <th>Статус</th>
                <th>Дата</th>
                <th>Карта</th>
              </tr>
            </thead>
            <tbody>
              {stats.recent_purchases.map(purchase => {
                const di = purchase.delivery_info;
                const hasMap = purchase.type === 'delivery' && di?.lat && di?.lng;
                return (
                <tr key={purchase.id}>
                  <td>#{purchase.id}</td>
                  <td>{purchase.user?.name || '—'}</td>
                  <td>{purchase.total_price} ₽</td>
                  <td>
                    <span className={`admin-badge ${purchase.type === 'online' ? 'info' : 'warning'}`}>
                      {purchase.type === 'online' ? 'Онлайн' : 'Доставка'}
                    </span>
                  </td>
                  <td>
                    <span className={`admin-badge ${purchase.status === 'delivered' ? 'success' : purchase.status === 'online' ? 'info' : 'warning'}`}>
                      {purchase.status === 'online' ? 'Онлайн' : purchase.status === 'shipping' ? 'В доставке' : 'Доставлено'}
                    </span>
                  </td>
                  <td>{new Date(purchase.created_at).toLocaleDateString('ru-RU')}</td>
                  <td>
                    {hasMap && (
                      <button
                        className="admin-btn secondary"
                        onClick={() => setMapModal({ lat: di.lat, lng: di.lng, address: di.address })}
                      >
                        🗺️ Карта
                      </button>
                    )}
                  </td>
                </tr>
              )})}
            </tbody>
          </table>
        ) : (
          <p style={{ color: 'var(--color-text-light)' }}>Пока нет заказов</p>
        )}
      </div>
      {mapModal && (
        <div className="admin-modal-overlay" onClick={() => setMapModal(null)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()} style={{ width: '90%', maxWidth: '800px' }}>
            <div className="admin-modal-header">
              <h2 className="admin-modal-title">Точка доставки</h2>
              <button className="admin-modal-close" onClick={() => setMapModal(null)}>×</button>
            </div>
            <p style={{ marginBottom: '12px', fontSize: '14px', color: 'var(--color-text-light)' }}>
              {mapModal.address || 'Адрес не указан'}
            </p>
            <DeliveryMap
              defaultLat={mapModal.lat}
              defaultLng={mapModal.lng}
              onLocationSelect={() => {}}
            />
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default Dashboard;
