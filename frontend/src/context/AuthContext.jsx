
import { createContext, useContext, useEffect, useState } from 'react';

import api from '../api/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

    useEffect(() => {
      checkAuth();
    },[]);

    const checkAuth = async() => {
      const token = localStorage.getItem('auth_token');

      if(token){
        try {          
          api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          const response = await api.get('/user');
          setUser(response.data);

        } catch (error) {
          console.log(error);
          localStorage.removeItem('auth_token', token);
          delete defaults.headers.common['Authorization'];
        }
      }

      setLoading(false);
    }

    const updateAuthContext = (token, userData) => {
      localStorage.setItem('auth_token', token);
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setUser(userData)
    }

    const clearAuthState = () => {
      localStorage.removeItem('auth_token');
      delete defaults.headers.common['Authorization'];
      setUser(null);
    }

  return (
    <AuthContext.Provider value={{user, updateAuthContext, loading, checkAuth, clearAuthState}}>
      { children }
    </AuthContext.Provider>
      
  );
};

export const useAuth = () => useContext(AuthContext);