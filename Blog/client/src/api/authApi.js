import API from './axios';

// Register new user
export const registerUser = async (name, email, password) => {
  const { data } = await API.post('/auth/register', { name, email, password });
  return data;
};

// Login user
export const loginUser = async (email, password) => {
  const { data } = await API.post('/auth/login', { email, password });
  return data;
};

// Get current user from token (used on page refresh)
export const getMe = async (token) => {
  const { data } = await API.get('/auth/me', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data;
};
