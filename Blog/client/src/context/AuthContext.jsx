import { createContext, useContext, useState, useEffect } from 'react';
import { loginUser, registerUser, getMe } from '../api/authApi';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On app mount, check if there's a saved token and restore the session
  useEffect(() => {
    const token = localStorage.getItem('blogToken');
    if (token) {
      getMe(token)
        .then((data) => setUser({ ...data, token }))
        .catch(() => {
          // Token is invalid/expired — clear it
          localStorage.removeItem('blogToken');
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  // Login: call API, save token, update state
  const login = async (email, password) => {
    const data = await loginUser(email, password);
    localStorage.setItem('blogToken', data.token);
    setUser(data);
    return data;
  };

  // Register: call API, save token, update state
  const register = async (name, email, password) => {
    const data = await registerUser(name, email, password);
    localStorage.setItem('blogToken', data.token);
    setUser(data);
    return data;
  };

  // Logout: clear token and reset user state
  const logout = () => {
    localStorage.removeItem('blogToken');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for easy access to auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
