import axiosClient from './axiosClient';

export const login = async (email: string, password: string) => {
  const res = await axiosClient.post('/auth/login', { email, password });
  return res.data;
};

export const register = async (email: string, password: string) => {
  const res = await axiosClient.post('/auth/register', { email, password });
  return res.data;
};


export const logout = () => {
  localStorage.removeItem("token");
}

export const getToken = () => localStorage.getItem("token");
