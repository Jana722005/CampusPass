import React, { createContext, useState, useEffect } from 'react';
import api from '../api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('campuspass_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (collegeEmail, password) => {
    const { data } = await api.post('/auth/login', { collegeEmail, password });
    localStorage.setItem('campuspass_user', JSON.stringify(data));
    setUser(data);
    return data;
  };

  const register = async (fullName, collegeEmail, password, role) => {
    const { data } = await api.post('/auth/register', { fullName, collegeEmail, password, role });
    return data;
  };

  const logout = () => {
    localStorage.removeItem('campuspass_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
