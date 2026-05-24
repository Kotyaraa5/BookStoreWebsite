import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Login.css';

const Login = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [name, setName] = useState('');
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const { login: authLogin, register, error: authError, clearError } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    
    if (!login || !login.includes('@')) {
      newErrors.login = 'Введите корректный email';
    }
    
    if (!password || password.length < 6) {
      newErrors.password = 'Пароль должен быть не менее 6 символов';
    }
    
    if (isRegistering) {
      if (!name || name.length < 2) {
        newErrors.name = 'Имя должно быть не менее 2 символов';
      }
      
      if (password !== confirmPassword) {
        newErrors.confirmPassword = 'Пароли не совпадают';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();
    
    if (!validate()) return;
    
    setIsLoading(true);

    const result = isRegistering 
      ? await register(login, password, name)
      : await authLogin(login, password);
    
    if (result.success) {
      navigate('/mybooks');
    }
    
    setIsLoading(false);
  };

  const toggleMode = () => {
    setIsRegistering(!isRegistering);
    setErrors({});
    clearError();
    setName('');
    setConfirmPassword('');
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h1 className="login-title">
          {isRegistering ? 'Регистрация' : 'Вход в аккаунт'}
        </h1>
        <p className="login-subtitle">
          {isRegistering ? 'Создайте новый аккаунт' : 'Введите свои данные для входа'}
        </p>

        {(authError || errors.form) && (
          <div className="error-message">{authError || errors.form}</div>
        )}

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          {isRegistering && (
            <div className="form-group">
              <label className="form-label">Имя</label>
              <input
                type="text"
                className={`form-input ${errors.name ? 'error' : ''}`}
                placeholder="Введите ваше имя"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className={`form-input ${errors.login ? 'error' : ''}`}
              placeholder="email@example.com"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
            />
            {errors.login && <span className="field-error">{errors.login}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Пароль</label>
            <input
              type="password"
              className={`form-input ${errors.password ? 'error' : ''}`}
              placeholder="••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>

          {isRegistering && (
            <div className="form-group">
              <label className="form-label">Подтвердите пароль</label>
              <input
                type="password"
                className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                placeholder="••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              {errors.confirmPassword && (
                <span className="field-error">{errors.confirmPassword}</span>
              )}
            </div>
          )}

          <button 
            type="submit" 
            className="login-btn"
            disabled={isLoading}
          >
            {isLoading 
              ? (isRegistering ? 'Регистрация...' : 'Вход...') 
              : (isRegistering ? 'Зарегистрироваться' : 'Войти')
            }
          </button>
        </form>

        <div className="auth-switch">
          <p>
            {isRegistering ? 'Уже есть аккаунт?' : 'Ещё нет аккаунта?'}
            <button 
              className="switch-btn"
              onClick={toggleMode}
            >
              {isRegistering ? 'Войти' : 'Зарегистрироваться'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
