const Task = require('../models/Task');

// @desc    Get all tasks for the logged-in user with filters and sorting
// @route   GET /api/tasks
// @access  Private
const getTasks = async (req, res) => {
  try {
    // Start with querying tasks belonging to the logged-in user
    let query = { user: req.user._id };

    // 1. Filtering by Status
    if (req.query.status && req.query.status !== 'all') {
      query.status = req.query.status;
    }

    // 2. Filtering by Priority
    if (req.query.priority && req.query.priority !== 'all') {
      query.priority = req.query.priority;
    }

    // 3. Filtering by Category
    if (req.query.category && req.query.category !== 'all') {
      // Direct comparison, case-insensitive or exact
      query.category = { $regex: new RegExp('^' + req.query.category + '$', 'i') };
    }

    // 4. Search functionality (title or description)
    if (req.query.search) {
      const searchRegex = new RegExp(req.query.search, 'i');
      query.$or = [
        { title: searchRegex },
        { description: searchRegex }
      ];
    }

    // 5. Sorting
    let sortOptions = {};
    const sortBy = req.query.sortBy || 'createdAt';
    const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;

    if (sortBy === 'dueDate') {
      // Push null due dates to the end when sorting ascending, or just sort normally
      sortOptions = { dueDate: sortOrder, createdAt: -1 };
    } else if (sortBy === 'title') {
      sortOptions = { title: sortOrder };
    } else if (sortBy === 'priority') {
      // Since priority is a string ('low', 'medium', 'high'), standard DB sort is alphabetical.
      // We will sort by createdAt for now, and we can handle custom priority sorting in frontend if needed,
      // or we can sort by priority in DB (which would be 'high' -> 'low' -> 'medium' alphabetically).
      // Let's sort by createdAt as secondary.
      sortOptions = { createdAt: -1 };
    } else {
      // Default: Newest first (createdAt: -1)
      sortOptions = { [sortBy]: sortOrder };
    }

    const tasks = await Task.find(query).sort(sortOptions);

    // If sorting by priority is requested, we can perform an in-memory sort to be accurate:
    // priority: high (3) > medium (2) > low (1)
    if (sortBy === 'priority') {
      const priorityWeights = { high: 3, medium: 2, low: 1 };
      tasks.sort((a, b) => {
        const weightA = priorityWeights[a.priority] || 0;
        const weightB = priorityWeights[b.priority] || 0;
        return sortOrder === 1 ? weightA - weightB : weightB - weightA;
      });
    }

    res.status(200).json(tasks);
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ message: 'Server error retrieving tasks' });
  }
};

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Private
const createTask = async (req, res) => {
  const { title, description, status, priority, category, dueDate } = req.body;

  try {
    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const task = await Task.create({
      user: req.user._id,
      title,
      description,
      status: status || 'pending',
      priority: priority || 'medium',
      category: category || 'General',
      dueDate: dueDate || null,
    });

    res.status(201).json(task);
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ message: 'Server error creating task' });
  }
};

// @desc    Update an existing task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = async (req, res) => {
  const { title, description, status, priority, category, dueDate } = req.body;

  try {
    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Verify task owner
    if (task.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to update this task' });
    }

    // Update fields if provided
    task.title = title !== undefined ? title : task.title;
    task.description = description !== undefined ? description : task.description;
    task.status = status !== undefined ? status : task.status;
    task.priority = priority !== undefined ? priority : task.priority;
    task.category = category !== undefined ? category : task.category;
    task.dueDate = dueDate !== undefined ? dueDate : task.dueDate;

    const updatedTask = await task.save();
    res.status(200).json(updatedTask);
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ message: 'Server error updating task' });
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Verify task owner
    if (task.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to delete this task' });
    }

    await task.deleteOne();
    res.status(200).json({ id: req.params.id, message: 'Task removed' });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ message: 'Server error deleting task' });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
};
