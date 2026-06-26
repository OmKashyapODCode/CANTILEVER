const Post = require('../models/Post');

// @desc   Get all posts with pagination, tag filter, and search
// @route  GET /api/posts
// @access Public
const getPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 9;
    const tag = req.query.tag;
    const search = req.query.search;

    // Build dynamic query
    let query = {};
    if (tag && tag !== 'All') {
      query.tags = { $in: [tag] };
    }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { excerpt: { $regex: search, $options: 'i' } },
      ];
    }

    const total = await Post.countDocuments(query);
    const posts = await Post.find(query)
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      posts,
      page,
      pages: Math.ceil(total / limit),
      total,
    });
  } catch (error) {
    console.error('Get posts error:', error.message);
    res.status(500).json({ message: 'Error fetching posts' });
  }
};

// @desc   Get a single post by ID
// @route  GET /api/posts/:id
// @access Public
const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate(
      'author',
      'name avatar bio'
    );

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.json(post);
  } catch (error) {
    console.error('Get post error:', error.message);
    res.status(500).json({ message: 'Error fetching post' });
  }
};

// @desc   Create a new blog post
// @route  POST /api/posts
// @access Private
const createPost = async (req, res) => {
  try {
    const { title, content, excerpt, coverImage, tags, readTime } = req.body;

    if (!title || !content || !excerpt) {
      return res.status(400).json({ message: 'Title, content, and excerpt are required' });
    }

    // Auto-calculate read time based on word count (~200 words per minute)
    const wordCount = content.replace(/<[^>]+>/g, '').split(/\s+/).length;
    const calculatedReadTime = Math.max(1, Math.ceil(wordCount / 200));

    const post = await Post.create({
      title,
      content,
      excerpt,
      coverImage: coverImage || '',
      tags: tags || [],
      readTime: readTime || calculatedReadTime,
      author: req.user._id,
    });

    const populated = await post.populate('author', 'name avatar');
    res.status(201).json(populated);
  } catch (error) {
    console.error('Create post error:', error.message);
    res.status(500).json({ message: 'Error creating post' });
  }
};

// @desc   Update a blog post (author only)
// @route  PUT /api/posts/:id
// @access Private
const updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Verify the logged-in user is the post's author
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit this post' });
    }

    const { title, content, excerpt, coverImage, tags, readTime } = req.body;

    post.title = title || post.title;
    post.content = content || post.content;
    post.excerpt = excerpt || post.excerpt;
    post.coverImage = coverImage !== undefined ? coverImage : post.coverImage;
    post.tags = tags || post.tags;
    post.readTime = readTime || post.readTime;

    const updated = await post.save();
    await updated.populate('author', 'name avatar');

    res.json(updated);
  } catch (error) {
    console.error('Update post error:', error.message);
    res.status(500).json({ message: 'Error updating post' });
  }
};

// @desc   Delete a blog post (author only)
// @route  DELETE /api/posts/:id
// @access Private
const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Verify the logged-in user is the post's author
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this post' });
    }

    await post.deleteOne();
    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Delete post error:', error.message);
    res.status(500).json({ message: 'Error deleting post' });
  }
};

// @desc   Get all posts by a specific user
// @route  GET /api/posts/user/:userId
// @access Public
const getUserPosts = async (req, res) => {
  try {
    const posts = await Post.find({ author: req.params.userId })
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (error) {
    console.error('Get user posts error:', error.message);
    res.status(500).json({ message: 'Error fetching user posts' });
  }
};

module.exports = { getPosts, getPostById, createPost, updatePost, deletePost, getUserPosts };
