import React, { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';

const ProfileModal = () => {
  const { user, showProfileModal, closeProfileModal, updateProfile, logout } = useAuth();
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [avatar, setAvatar] = useState(user?.avatar || null);
  const fileInputRef = useRef(null);

  if (!showProfileModal) return null;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    updateProfile({ firstName, lastName, avatar });
    closeProfileModal();
  };

  const overlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0,0,0,0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1001,
  };

  const modalStyle = {
    position: 'relative',
    background: '#ede6d6',
    padding: '40px',
    borderRadius: '8px',
    width: '450px',
    maxWidth: '90%',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
  };

  const titleStyle = {
    fontFamily: 'serif',
    fontSize: '28px',
    textTransform: 'uppercase',
    marginBottom: '30px',
    textAlign: 'center',
  };

  const avatarContainerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: '25px',
  };

  const avatarWrapperStyle = {
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    overflow: 'hidden',
    cursor: 'pointer',
    border: '3px solid #c4bcab',
    marginBottom: '15px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#f1ede3',
  };

  const avatarImgStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  };

  const defaultAvatarStyle = {
    fontSize: '50px',
    color: '#7a756f',
  };

  const uploadBtnStyle = {
    background: '#5c4d43',
    color: '#dcd3c1',
    border: 'none',
    padding: '10px 25px',
    fontSize: '14px',
    cursor: 'pointer',
  };

  const inputGroupStyle = {
    marginBottom: '20px',
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '8px',
    fontSize: '14px',
    color: '#6b665f',
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 15px',
    border: '1px solid #c4bcab',
    background: 'transparent',
    fontSize: '16px',
    outline: 'none',
  };

  const btnRowStyle = {
    display: 'flex',
    gap: '15px',
    marginTop: '25px',
  };

  const saveBtnStyle = {
    flex: 1,
    padding: '12px',
    background: '#5c4d43',
    color: '#dcd3c1',
    border: 'none',
    fontSize: '16px',
    cursor: 'pointer',
  };

  const cancelBtnStyle = {
    flex: 1,
    padding: '12px',
    background: 'transparent',
    color: '#6b665f',
    border: '1px solid #c4bcab',
    fontSize: '16px',
    cursor: 'pointer',
  };

  const closeBtnStyle = {
    position: 'absolute',
    top: '10px',
    right: '15px',
    fontSize: '24px',
    cursor: 'pointer',
    color: '#7a756f',
    background: 'none',
    border: 'none',
  };

  const logoutBtnStyle = {
    width: '100%',
    marginTop: '15px',
    padding: '12px',
    background: 'transparent',
    color: '#e74c3c',
    border: '1px solid #e74c3c',
    fontSize: '14px',
    cursor: 'pointer',
  };

  return (
    <div style={overlayStyle} onClick={closeProfileModal}>
      <div style={modalStyle} onClick={e => e.stopPropagation()}>
        <button style={closeBtnStyle} onClick={closeProfileModal}>×</button>
        <h2 style={titleStyle}>Профиль</h2>

        <div style={avatarContainerStyle}>
          <div
            style={avatarWrapperStyle}
            onClick={() => fileInputRef.current.click()}
          >
            {avatar ? (
              <img src={avatar} alt="Аватар" style={avatarImgStyle} />
            ) : (
              <span style={defaultAvatarStyle}>👤</span>
            )}
          </div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/png, image/jpeg, image/jpg"
            style={{ display: 'none' }}
          />
          <button
            onClick={() => fileInputRef.current.click()}
            style={uploadBtnStyle}
          >
            Загрузить аватар
          </button>
        </div>

        <div style={inputGroupStyle}>
          <label style={labelStyle}>Имя</label>
          <input
            type="text"
            value={firstName}
            onChange={e => setFirstName(e.target.value)}
            style={inputStyle}
            placeholder="Введите имя"
          />
        </div>

        <div style={inputGroupStyle}>
          <label style={labelStyle}>Фамилия</label>
          <input
            type="text"
            value={lastName}
            onChange={e => setLastName(e.target.value)}
            style={inputStyle}
            placeholder="Введите фамилию"
          />
        </div>

        <div style={btnRowStyle}>
          <button onClick={handleSave} style={saveBtnStyle}>Сохранить</button>
          <button onClick={closeProfileModal} style={cancelBtnStyle}>Отмена</button>
        </div>
        <button onClick={logout} style={logoutBtnStyle}>Выйти из профиля</button>
      </div>
    </div>
  );
};

export default ProfileModal;