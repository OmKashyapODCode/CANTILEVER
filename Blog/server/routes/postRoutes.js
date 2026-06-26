const express = require('express');
const router = express.Router();
const {
  getPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  getUserPosts,
} = require('../controllers/postController');
const { protect } = require('../middleware/authMiddleware');

// GET /api/posts — Get all posts (public, with pagination & filters)
router.get('/', getPosts);

// GET /api/posts/user/:userId — Get posts by a specific user (public)
// IMPORTANT: this route must come BEFORE /:id to avoid conflict
router.get('/user/:userId', getUserPosts);

// GET /api/posts/:id — Get a single post (public)
router.get('/:id', getPostById);

// POST /api/posts — Create a new post (protected)
router.post('/', protect, createPost);

// PUT /api/posts/:id — Update a post (protected, author only)
router.put('/:id', protect, updatePost);

// DELETE /api/posts/:id — Delete a post (protected, author only)
router.delete('/:id', protect, deletePost);

module.exports = router;
