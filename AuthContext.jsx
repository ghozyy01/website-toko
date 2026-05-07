import React, { createContext, useContext, useState } from 'react';
import { getCurrentUser, login as authLogin, logout as authLogout } from '../utils/auth';

const AuthContext = createContext(null);

// Initialize user synchronously from localStorage to avoid race conditions
function getInitialUser() {
  try {
    return getCurrentUser();
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getInitialUser);

  const login = (username, password) => {
    const success = authLogin(username, password);
    if (success) {
      const currentUser = getCurrentUser();
      setUser(currentUser);
    }
    return success;
  };

  const logout = () => {
    authLogout();
    setUser(null);
  };

  const isAuthenticated = !!user;
  const isAdminUser = user && user.role === 'admin';

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated, isAdminUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
