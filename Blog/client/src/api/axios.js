import axios from 'axios';

// Axios instance — baseURL uses Vite proxy in dev, VITE_API_URL in production
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
});

// Attach JWT token to every outgoing request automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('blogToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
