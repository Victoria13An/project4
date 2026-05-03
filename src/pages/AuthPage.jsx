import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Login from '../components/LoginForm';
import Register from '../components/RegisterForm';
import { isAuthenticated } from '../auth';
import '../App.css';

const AuthPage = ({ onLoginSuccess }) => {
  const [showLogin, setShowLogin] = useState(true);
  const navigate = useNavigate();

  // если уже авторизован — перенаправляем на главную
  if (isAuthenticated()) {
    navigate('/');
    return null;
  }

  const handleLoginSuccess = (userData) => {
    onLoginSuccess(userData);
    navigate('/');
  };

  const handleRegisterSuccess = () => {
    setShowLogin(true);
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        {showLogin ? (
          <>
            <Login onLoginSuccess={handleLoginSuccess} />
            <p className="auth-switch">
              Нет аккаунта?{' '}
              <button onClick={() => setShowLogin(false)}>Зарегистрироваться</button>
            </p>
          </>
        ) : (
          <>
            <Register onRegisterSuccess={handleRegisterSuccess} />
            <p className="auth-switch">
              Уже есть аккаунт?{' '}
              <button onClick={() => setShowLogin(true)}>Войти</button>
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default AuthPage;