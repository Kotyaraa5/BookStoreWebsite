import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { uploadApi, normalizeStorageUrl } from '../../api';
import './Profile.css';

const Profile = () => {
  const { user, logout, updateUser } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    firstName: user?.name?.split(' ')[1] || '',
    lastName: user?.name?.split(' ')[0] || '',
    middleName: '',
  });
  const [avatar, setAvatar] = useState(user?.avatar || null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (user) {
      setAvatar(user.avatar || null);
      const nameParts = user.name?.split(' ') || ['', ''];
      setFormData({
        lastName: nameParts[0] || '',
        firstName: nameParts[1] || '',
        middleName: '',
      });
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
    setSuccess('');
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Пожалуйста, выберите изображение');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setError('Размер файла не должен превышать 2 МБ');
      return;
    }

    setIsUploading(true);
    setError('');
    setSuccess('');

    try {
      const response = await uploadApi.upload(file, 'avatar');
      if (response.data.success) {
        setAvatar(response.data.url);
        setSuccess('Аватар загружен. Сохраните профиль.');
      }
    } catch (err) {
      const message = err.response?.data?.error
        || err.response?.data?.message
        || 'Ошибка загрузки аватара';
      setError(message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSave = async () => {
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      const fullName = `${formData.lastName} ${formData.firstName}`.trim();
      const result = await updateUser({
        name: fullName,
        avatar: avatar,
      });

      if (result.success) {
        setSuccess('Профиль обновлен!');
      } else {
        setError(result.error || 'Ошибка обновления профиля');
      }
    } catch (err) {
      setError('Ошибка соединения с сервером');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-container">
        <h1 className="profile-title">ПРОФИЛЬ</h1>
        
        <div className="profile-content">
          <div className="profile-avatar-section">
            <div className="profile-avatar-wrapper" onClick={handleAvatarClick}>
              {avatar ? (
                <img
                  src={normalizeStorageUrl(avatar)}
                  alt="Аватар"
                  className="profile-avatar-img"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.classList.add('avatar-load-error');
                  }}
                />
              ) : (
                <div className="profile-avatar-placeholder">
                  <img 
                    src="/images/svg/user-light.svg" 
                    alt="Профиль" 
                    className="profile-avatar-icon"
                  />
                </div>
              )}
              {isUploading && (
                <div className="profile-avatar-overlay">
                  <span>Загрузка...</span>
                </div>
              )}
              {!isUploading && (
                <div className="profile-avatar-overlay">
                  <span>Изменить</span>
                </div>
              )}
            </div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="profile-file-input"
            />
          </div>

          {error && <div className="profile-error">{error}</div>}
          {success && <div className="profile-success">{success}</div>}

          <div className="profile-form">
            <div className="profile-form-group">
              <div className="profile-input-wrapper">
                <input
                  type="text"
                  name="lastName"
                  className="profile-input"
                  placeholder="Фамилия"
                  value={formData.lastName}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            
            <div className="profile-form-group">
              <div className="profile-input-wrapper">
                <input
                  type="text"
                  name="firstName"
                  className="profile-input"
                  placeholder="Имя"
                  value={formData.firstName}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            
            <div className="profile-form-group">
              <div className="profile-input-wrapper">
                <input
                  type="text"
                  name="middleName"
                  className="profile-input"
                  placeholder="Отчество"
                  value={formData.middleName}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="profile-email">
              {user?.email}
            </div>
          </div>

          <div className="profile-actions">
            <button 
              className="profile-save-btn" 
              onClick={handleSave}
              disabled={isLoading}
            >
              {isLoading ? 'Сохранение...' : 'Сохранить'}
            </button>
            <button className="profile-logout-btn" onClick={logout}>
              Выйти из аккаунта
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
