import React, { createContext, useState, useEffect } from 'react';
import axiosInstance from '../axiosInstance';

export const GeneralContext = createContext();

export const GeneralProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    try {
      const res = await axiosInstance.get('/users/dashboard');
      setUser(res.data.user);
    } catch (err) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const logout = async () => {
    await axiosInstance.post('/users/logout').catch(() => {});
    setUser(null);
  };

  return (
    <GeneralContext.Provider value={{ user, setUser, loading, logout }}>
      {children}
    </GeneralContext.Provider>
  );
};
