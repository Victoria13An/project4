const USERS_KEY = 'registered_users';
const CURRENT_USER_KEY = 'current_user';


export const validatePassword = (password) => {
  const regex = /^[A-Za-z0-9]{6,}$/;
  return regex.test(password);
};

export const register = (name, login, password) => {
 
  if (!validatePassword(password)) {
    return { 
      success: false, 
      error: 'Пароль должен содержать минимум 6 символов из английских букв и цифр' 
    };
  }

  const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  const exists = users.find(u => u.login === login);
  
  if (exists) {
    return { success: false, error: 'Пользователь с таким логином уже существует' };
  }
  
  const newUser = { name, login, password };
  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  
  return { success: true };
};

export const login = (login, password) => {
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  const user = users.find(u => u.login === login && u.password === password);
  
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({ name: user.name, login: user.login }));
    return { success: true, user: { name: user.name, login: user.login } };
  }
  
  return { success: false, error: 'Неверный логин или пароль' };
};

export const logout = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

export const isAuthenticated = () => {
  return localStorage.getItem(CURRENT_USER_KEY) !== null;
};

export const getCurrentUser = () => {
  const user = localStorage.getItem(CURRENT_USER_KEY);
  return user ? JSON.parse(user) : null;
};