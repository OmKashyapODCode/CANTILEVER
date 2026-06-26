import API from './axios';

// Get all posts with optional pagination and filters
export const getAllPosts = async (params = {}) => {
  const { data } = await API.get('/posts', { params });
  return data;
};

// Get a single post by ID
export const getPostById = async (id) => {
  const { data } = await API.get(`/posts/${id}`);
  return data;
};

// Create a new post (requires auth)
export const createPost = async (postData) => {
  const { data } = await API.post('/posts', postData);
  return data;
};

// Update an existing post (requires auth + ownership)
export const updatePost = async (id, postData) => {
  const { data } = await API.put(`/posts/${id}`, postData);
  return data;
};

// Delete a post (requires auth + ownership)
export const deletePost = async (id) => {
  const { data } = await API.delete(`/posts/${id}`);
  return data;
};

// Get all posts by a specific user
export const getUserPosts = async (userId) => {
  const { data } = await API.get(`/posts/user/${userId}`);
  return data;
};
