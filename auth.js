export const checkAuth = () => {
  const user = localStorage.getItem('currentUser');
  return !!user;
};

export const getCurrentUser = () => {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
};

export const login = (username, password) => {
  if (username && password) {
    // Check if we already have a userId for this username
    const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '{}');
    let userId;
    if (existingUsers[username]) {
      userId = existingUsers[username];
    } else {
      userId = 'USR-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 4).toUpperCase();
      existingUsers[username] = userId;
      localStorage.setItem('registeredUsers', JSON.stringify(existingUsers));
    }
    const user = { username, userId, role: username === 'admin' ? 'admin' : 'user' };
    localStorage.setItem('currentUser', JSON.stringify(user));
    return true;
  }
  return false;
};

export const logout = () => {
  localStorage.removeItem('currentUser');
};

export const isAdmin = () => {
  const user = getCurrentUser();
  return user && user.role === 'admin';
};
