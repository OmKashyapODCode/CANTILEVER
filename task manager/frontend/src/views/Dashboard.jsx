import React, { useState, useEffect } from 'react';
import { useAuth, api } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import TaskCard from '../components/TaskCard';
import TaskDetail from '../components/TaskDetail';
import TaskForm from '../components/TaskForm';
import { 
  Search, 
  SlidersHorizontal, 
  Plus, 
  Menu, 
  CheckCircle, 
  Clock, 
  ListTodo, 
  AlertCircle,
  TrendingUp,
  ArrowUpDown,
  Filter
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  
  // Layout States
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'tasks', 'categories', 'settings'
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);

  // Tasks States
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filters & Sorting States
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');

  // Categories list
  const [categories, setCategories] = useState(['All']);

  // Load Tasks
  const fetchTasks = async () => {
    setLoading(true);
    setError('');
    try {
      // Build query string params
      const params = {};
      if (statusFilter !== 'all') params.status = statusFilter;
      if (priorityFilter !== 'all') params.priority = priorityFilter;
      if (categoryFilter !== 'all') params.category = categoryFilter;
      if (searchQuery.trim()) params.search = searchQuery.trim();
      params.sortBy = sortBy;
      params.sortOrder = sortOrder;

      const response = await api.get('/api/tasks', { params });
      setTasks(response.data);

      // If selected task is updated, find it in the new list to keep details fresh
      if (selectedTask) {
        const updatedSelected = response.data.find(t => t._id === selectedTask._id);
        setSelectedTask(updatedSelected || null);
      }
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError('Failed to load tasks. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Re-fetch tasks when filters or sorting changes
  useEffect(() => {
    fetchTasks();
  }, [statusFilter, priorityFilter, categoryFilter, sortBy, sortOrder, activeTab]);

  // Debounced/Triggered Search
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchTasks();
  };

  // Fetch unique categories whenever task list updates
  useEffect(() => {
    const loadCategories = async () => {
      try {
        // Fetch all tasks unfiltered to get full list of categories
        const response = await api.get('/api/tasks');
        const allTasks = response.data;
        const uniqueCategories = ['All', ...new Set(allTasks.map(t => t.category || 'General'))];
        setCategories(uniqueCategories);
      } catch (err) {
        console.error('Error loading categories:', err);
      }
    };
    loadCategories();
  }, [tasks.length]);

  // Task Action: Create
  const handleCreateTask = async (taskData) => {
    try {
      const response = await api.post('/api/tasks', taskData);
      setTasks(prev => [response.data, ...prev]);
      // Select the newly created task
      setSelectedTask(response.data);
      return true;
    } catch (err) {
      console.error('Create task error:', err);
      return false;
    }
  };

  // Task Action: Update
  const handleUpdateTask = async (id, updatedFields) => {
    try {
      const response = await api.put(`/api/tasks/${id}`, updatedFields);
      // Update local task state
      setTasks(prev => prev.map(t => t._id === id ? response.data : t));
      setSelectedTask(response.data);
      return true;
    } catch (err) {
      console.error('Update task error:', err);
      return false;
    }
  };

  // Task Action: Status change (Quick toggle)
  const handleStatusToggle = async (id, newStatus) => {
    try {
      const response = await api.put(`/api/tasks/${id}`, { status: newStatus });
      setTasks(prev => prev.map(t => t._id === id ? response.data : t));
      if (selectedTask?._id === id) {
        setSelectedTask(response.data);
      }
    } catch (err) {
      console.error('Status toggle error:', err);
    }
  };

  // Task Action: Delete
  const handleDeleteTask = async (id) => {
    try {
      await api.delete(`/api/tasks/${id}`);
      setTasks(prev => prev.filter(t => t._id !== id));
      if (selectedTask?._id === id) {
        setSelectedTask(null);
      }
      return true;
    } catch (err) {
      console.error('Delete task error:', err);
      return false;
    }
  };

  // Stats calculation (from current unfiltered state or general state)
  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    pending: tasks.filter(t => t.status === 'pending').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
  };

  const getCompletionPercentage = () => {
    if (stats.total === 0) return 0;
    return Math.round((stats.completed / stats.total) * 100);
  };

  // Filter lists by category on Category Tab view
  const categoryTasks = activeTab === 'categories' && categoryFilter !== 'all'
    ? tasks.filter(t => t.category?.toLowerCase() === categoryFilter.toLowerCase())
    : tasks;

  return (
    <div className="min-h-screen bg-slate-50/60 flex text-slate-800 font-outfit">
      {/* Sidebar navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={sidebarOpen} 
        setIsOpen={setSidebarOpen} 
      />

      {/* Main Panel Content */}
      <div className="flex-1 lg:pl-[280px] flex flex-col min-h-screen">
        {/* Top Header Navbar */}
        <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-100 z-30 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 hover:bg-slate-50 rounded-xl text-slate-500 lg:hidden transition-all"
            >
              <Menu size={20} />
            </button>
            <div>
              <h1 className="text-xl font-bold text-slate-800 capitalize tracking-tight">
                {activeTab === 'dashboard' ? `Welcome, ${user?.username || 'User'}` : activeTab}
              </h1>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5 font-semibold">
                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick Create Button */}
            <button
              onClick={() => setFormOpen(true)}
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2.5 rounded-2xl flex items-center gap-2 text-sm shadow-md shadow-blue-500/10 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300"
            >
              <Plus size={18} />
              <span className="hidden sm:inline">New Task</span>
            </button>
          </div>
        </header>

        {/* Core Screen Switcher */}
        <main className="flex-1 p-6 flex flex-col gap-6 overflow-x-hidden">
          {error && (
            <div className="flex items-center gap-3 p-4 bg-rose-50 border border-rose-100 rounded-2xl text-rose-600 text-sm animate-fade-in font-sans">
              <AlertCircle size={18} />
              <p>{error}</p>
            </div>
          )}

          {/* VIEW: DASHBOARD & ALL TASKS & CATEGORIES */}
          {activeTab !== 'settings' && (
            <>
              {/* Dashboard stats cards (Only on 'dashboard' tab) */}
              {activeTab === 'dashboard' && (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 animate-slide-up">
                  {/* Total Card */}
                  <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-premium flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Tasks</p>
                      <h3 className="text-3xl font-extrabold text-slate-800">{stats.total}</h3>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center">
                      <ListTodo size={22} />
                    </div>
                  </div>

                  {/* Pending Card */}
                  <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-premium flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pending</p>
                      <h3 className="text-3xl font-extrabold text-slate-800">{stats.pending}</h3>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center">
                      <Clock size={22} />
                    </div>
                  </div>

                  {/* In Progress Card */}
                  <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-premium flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">In Progress</p>
                      <h3 className="text-3xl font-extrabold text-slate-800">{stats.inProgress}</h3>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-500 flex items-center justify-center">
                      <TrendingUp size={22} />
                    </div>
                  </div>

                  {/* Completed Card & Progress */}
                  <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-premium flex flex-col justify-between gap-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Completed</p>
                        <h3 className="text-3xl font-extrabold text-slate-800">{stats.completed}</h3>
                      </div>
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center">
                        <CheckCircle size={22} />
                      </div>
                    </div>
                    {/* Visual Progress Bar */}
                    <div className="w-full space-y-1.5 font-sans">
                      <div className="flex justify-between text-xs font-bold text-slate-400">
                        <span>Completion</span>
                        <span>{getCompletionPercentage()}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-emerald-500 rounded-full transition-all duration-500" 
                          style={{ width: `${getCompletionPercentage()}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Horizontal Category Tab Bar (Matches right mockup) */}
              <div className="bg-white p-2.5 rounded-2xl border border-slate-100 flex items-center gap-2 overflow-x-auto shadow-sm">
                {categories.map((cat) => {
                  const catLabel = cat === 'All' ? 'All' : cat;
                  const isCatActive = categoryFilter.toLowerCase() === cat.toLowerCase();
                  return (
                    <button
                      key={cat}
                      onClick={() => setCategoryFilter(cat === 'All' ? 'all' : cat)}
                      className={`px-4 py-2 text-sm font-semibold rounded-xl whitespace-nowrap transition-all ${
                        isCatActive
                          ? 'bg-blue-50 text-blue-600'
                          : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50/50'
                      }`}
                    >
                      {catLabel}
                    </button>
                  );
                })}
              </div>

              {/* Double Column Workspace */}
              <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0 items-stretch">
                {/* Column 1: Task List, Filters, Searches */}
                <div className={`lg:col-span-7 flex flex-col gap-5 ${selectedTask ? 'hidden lg:flex' : 'flex'}`}>
                  {/* Search and Quick filters panel */}
                  <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-premium flex flex-col sm:flex-row gap-4 items-center">
                    <form onSubmit={handleSearchSubmit} className="w-full sm:flex-1 relative font-sans">
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search tasks..."
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all text-slate-700 placeholder:text-slate-400 text-sm"
                      />
                      <Search size={18} className="absolute left-3.5 top-3.5 text-slate-400" />
                    </form>

                    {/* Filter Dropdown Triggers */}
                    <div className="flex gap-3 w-full sm:w-auto font-sans text-xs shrink-0">
                      {/* Status */}
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="flex-1 sm:flex-initial bg-slate-50 border border-slate-100 rounded-2xl px-3.5 py-3 focus:outline-none text-slate-500 font-semibold"
                      >
                        <option value="all">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>

                      {/* Sort option */}
                      <select
                        value={`${sortBy}-${sortOrder}`}
                        onChange={(e) => {
                          const [by, order] = e.target.value.split('-');
                          setSortBy(by);
                          setSortOrder(order);
                        }}
                        className="flex-1 sm:flex-initial bg-slate-50 border border-slate-100 rounded-2xl px-3.5 py-3 focus:outline-none text-slate-500 font-semibold"
                      >
                        <option value="createdAt-desc">Newest</option>
                        <option value="createdAt-asc">Oldest</option>
                        <option value="dueDate-asc">Due Date</option>
                        <option value="priority-desc">Priority</option>
                        <option value="title-asc">A-Z</option>
                      </select>
                    </div>
                  </div>

                  {/* Task Scroll Container */}
                  <div className="flex-1 overflow-y-auto max-h-[60vh] lg:max-h-[calc(100vh-270px)] pr-2 space-y-4">
                    {loading ? (
                      // Skeleton Loading cards
                      [1, 2, 3].map(n => (
                        <div key={n} className="p-5 bg-white rounded-3xl border border-slate-100 flex flex-col gap-4 animate-pulse">
                          <div className="flex justify-between">
                            <div className="w-16 h-5 bg-slate-100 rounded-md" />
                            <div className="w-12 h-5 bg-slate-100 rounded-md" />
                          </div>
                          <div className="w-2/3 h-6 bg-slate-100 rounded-md" />
                          <div className="w-full h-12 bg-slate-100 rounded-md" />
                          <div className="flex justify-between border-t border-slate-50 pt-3">
                            <div className="w-24 h-4 bg-slate-100 rounded-md" />
                            <div className="w-6 h-6 bg-slate-100 rounded-full" />
                          </div>
                        </div>
                      ))
                    ) : tasks.length === 0 ? (
                      <div className="bg-white border border-slate-100 rounded-3xl p-10 text-center flex flex-col items-center justify-center">
                        <ListTodo size={40} className="text-slate-300 mb-3" />
                        <h4 className="font-bold text-slate-700">No Tasks Found</h4>
                        <p className="text-slate-400 text-sm font-sans mt-1">
                          Try adjusting your search query, status filters, or create a new task.
                        </p>
                      </div>
                    ) : (
                      tasks.map(task => (
                        <TaskCard
                          key={task._id}
                          task={task}
                          isSelected={selectedTask?._id === task._id}
                          onClick={() => setSelectedTask(task)}
                          onStatusChange={handleStatusToggle}
                          onDelete={handleDeleteTask}
                        />
                      ))
                    )}
                  </div>
                </div>

                {/* Column 2: Selected Task Detail panel */}
                <div className={`lg:col-span-5 h-full ${selectedTask ? 'col-span-1 lg:block' : 'hidden lg:block'}`}>
                  <TaskDetail
                    task={selectedTask}
                    onUpdate={handleUpdateTask}
                    onDelete={handleDeleteTask}
                    onClose={() => setSelectedTask(null)}
                  />
                </div>
              </div>
            </>
          )}

          {/* VIEW: SETTINGS */}
          {activeTab === 'settings' && (
            <div className="bg-white rounded-3xl border border-slate-100 shadow-premium p-8 max-w-2xl animate-slide-up font-sans space-y-6">
              <div className="border-b border-slate-50 pb-4">
                <h2 className="text-2xl font-bold text-slate-800 font-outfit">Account Settings</h2>
                <p className="text-slate-400 text-sm mt-1">Manage your task profile and app details.</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Username</label>
                  <input
                    type="text"
                    disabled
                    value={user?.username || ''}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-slate-500 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Email Address</label>
                  <input
                    type="text"
                    disabled
                    value={user?.email || ''}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-slate-500 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Database Connection</label>
                  <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-emerald-700 text-xs flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping shrink-0" />
                    <span>MongoDB Atlas Connection Online & Secure</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-50 pt-6">
                <h4 className="font-bold text-slate-700 font-outfit">App Information</h4>
                <p className="text-slate-400 text-sm mt-1.5 leading-relaxed">
                  This premium Task Management Application was built using React, Vite, Tailwind CSS v3, and Node.js with Express & Mongoose.
                </p>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Task Creation Form Modal */}
      <TaskForm
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        onCreate={handleCreateTask}
      />
    </div>
  );
};

export default Dashboard;
