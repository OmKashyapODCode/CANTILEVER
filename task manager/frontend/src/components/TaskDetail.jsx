import React, { useState, useEffect } from 'react';
import { Edit3, Trash2, Calendar, Folder, AlertCircle, Save, X, CheckCircle, Clock, PlayCircle } from 'lucide-react';

const TaskDetail = ({ task, onUpdate, onDelete, onClose }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('pending');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('General');
  const [dueDate, setDueDate] = useState('');
  const [saveLoading, setSaveLoading] = useState(false);

  // Initialize form when task changes
  useEffect(() => {
    if (task) {
      setTitle(task.title || '');
      setDescription(task.description || '');
      setStatus(task.status || 'pending');
      setPriority(task.priority || 'medium');
      setCategory(task.category || 'General');
      setDueDate(task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : '');
      setIsEditing(false);
    }
  }, [task]);

  if (!task) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-white rounded-3xl border border-slate-100 font-outfit">
        <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 text-slate-300 flex items-center justify-center mb-4">
          <Clock size={28} />
        </div>
        <h4 className="text-lg font-bold text-slate-700">No Task Selected</h4>
        <p className="text-sm text-slate-400 font-sans max-w-xs mt-1.5 leading-relaxed">
          Select a task from the list to view its details, update its status, or make edits.
        </p>
      </div>
    );
  }

  const handleSave = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setSaveLoading(true);
    const success = await onUpdate(task._id, {
      title,
      description,
      status,
      priority,
      category,
      dueDate: dueDate || null,
    });
    setSaveLoading(false);
    if (success) {
      setIsEditing(false);
    }
  };

  const getStatusBadge = (s) => {
    switch (s) {
      case 'completed':
        return { label: 'Completed', color: 'bg-emerald-50 text-emerald-600 border-emerald-100', icon: CheckCircle };
      case 'in-progress':
        return { label: 'In Progress', color: 'bg-blue-50 text-blue-600 border-blue-100', icon: PlayCircle };
      case 'pending':
      default:
        return { label: 'Pending', color: 'bg-slate-50 text-slate-400 border-slate-100', icon: Clock };
    }
  };

  const statusBadge = getStatusBadge(task.status);
  const StatusIcon = statusBadge.icon;

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-premium p-6 flex flex-col gap-6 font-outfit h-full overflow-y-auto animate-fade-in">
      {/* Header View/Edit Controls */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-50">
        <h3 className="text-lg font-bold text-slate-800">Task Overview</h3>
        <div className="flex items-center gap-1.5">
          {!isEditing ? (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 text-blue-500 hover:bg-blue-50 rounded-xl transition-all duration-300 flex items-center gap-1.5 text-sm font-semibold"
                title="Edit Task"
              >
                <Edit3 size={16} />
                <span>Edit</span>
              </button>
              <button
                onClick={() => {
                  if (window.confirm('Are you sure you want to delete this task?')) {
                    onDelete(task._id);
                  }
                }}
                className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-all duration-300 flex items-center gap-1.5 text-sm font-semibold"
                title="Delete Task"
              >
                <Trash2 size={16} />
                <span>Delete</span>
              </button>
            </>
          ) : (
            <button
              onClick={() => setIsEditing(false)}
              className="p-2 text-slate-400 hover:bg-slate-50 rounded-xl transition-all duration-300 flex items-center gap-1.5 text-sm font-semibold"
            >
              <X size={16} />
              <span>Cancel</span>
            </button>
          )}
          
          {/* Close for Mobile split screen */}
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:bg-slate-50 rounded-xl transition-all duration-300 lg:hidden"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Main Content Pane */}
      {!isEditing ? (
        // STATIC VIEW MODE
        <div className="space-y-6 flex-1 flex flex-col">
          {/* Title & Status */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold bg-slate-50 text-slate-400 px-2.5 py-1 rounded-lg border border-slate-100 uppercase tracking-wider">
                {task.category || 'General'}
              </span>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border flex items-center gap-1.5 font-sans ${statusBadge.color}`}>
                <StatusIcon size={14} className="shrink-0" />
                <span>{statusBadge.label}</span>
              </span>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border uppercase tracking-wider font-sans ${
                task.priority === 'high' ? 'bg-orange-50 text-orange-600 border-orange-100' :
                task.priority === 'medium' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                'bg-blue-50 text-blue-600 border-blue-100'
              }`}>
                {task.priority} Priority
              </span>
            </div>
            <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight leading-tight">
              {task.title}
            </h2>
          </div>

          {/* Description Card */}
          <div className="flex-1 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Description</h4>
            <div className="p-5 bg-slate-50/50 rounded-2xl border border-slate-50 text-slate-600 text-sm leading-relaxed font-sans min-h-[140px] whitespace-pre-wrap">
              {task.description || 'No description provided.'}
            </div>
          </div>

          {/* Meta Info Panel */}
          <div className="grid grid-cols-2 gap-4 p-4 border border-slate-100 rounded-2xl bg-slate-50/30 text-sm font-sans mt-auto">
            <div className="flex items-center gap-2.5 text-slate-500">
              <Calendar size={16} className="text-slate-400 shrink-0" />
              <div>
                <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Due Date</p>
                <p className="font-semibold text-slate-700">
                  {task.dueDate ? new Date(task.dueDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'No due date'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 text-slate-500">
              <Clock size={16} className="text-slate-400 shrink-0" />
              <div>
                <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Created At</p>
                <p className="font-semibold text-slate-700">
                  {new Date(task.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        // DYNAMIC EDIT MODE FORM
        <form onSubmit={handleSave} className="space-y-5 flex-1 flex flex-col font-sans">
          {/* Title Input */}
          <div className="space-y-1.5 font-outfit">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Task Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Design homepage layout"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all text-slate-700 font-bold text-base"
            />
          </div>

          {/* Grid fields: Category, Priority, Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Category */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Category</label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. Design, Work, Personal"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all text-slate-700 text-sm"
              />
            </div>

            {/* Due Date */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all text-slate-700 text-sm"
              />
            </div>

            {/* Priority */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all text-slate-700 text-sm"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            {/* Status */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all text-slate-700 text-sm"
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          {/* Description Area */}
          <div className="space-y-1.5 flex-1 flex flex-col min-h-[140px]">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe this task details..."
              className="w-full flex-1 px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all text-slate-700 text-sm resize-none min-h-[140px] leading-relaxed"
            />
          </div>

          {/* Save Action */}
          <button
            type="submit"
            disabled={saveLoading}
            className="w-full py-3.5 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-2xl shadow-lg shadow-blue-500/10 transition-all flex items-center justify-center gap-2 text-sm mt-auto"
          >
            <Save size={18} />
            <span>{saveLoading ? 'Saving Changes...' : 'Save Changes'}</span>
          </button>
        </form>
      )}
    </div>
  );
};

export default TaskDetail;
