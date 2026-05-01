import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get('/me');
        if (response.data.status === 'success') {
          setUser(response.data.user);
        } else {
          logout();
        }
      } catch (error) {
        console.error("Error fetching user profile", error);
        // Note: Global interceptor in api.js handles 401
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [token]);

  const login = async (email, password) => {
    const response = await api.post('/login', { email, password });
    if (response.data.status === 'success') {
      const newToken = response.data.token;
      setToken(newToken);
      setUser(response.data.user);
      localStorage.setItem('token', newToken);
      return response.data;
    }
    throw new Error('Login failed');
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
