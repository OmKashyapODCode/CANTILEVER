import React from 'react';
import { Calendar, Circle, CheckCircle2, Clock, Trash2, Edit3, ArrowUpRight } from 'lucide-react';

const TaskCard = ({ task, isSelected, onClick, onStatusChange, onDelete }) => {
  // Format Date beautifully
  const formatDate = (dateStr) => {
    if (!dateStr) return 'No due date';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  // Determine if a task is overdue
  const isOverdue = () => {
    if (!task.dueDate || task.status === 'completed') return false;
    return new Date(task.dueDate) < new Date().setHours(0, 0, 0, 0);
  };

  // Color classes for Priority
  const getPriorityClasses = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-brand-orange-light text-brand-orange-dark border-brand-orange-light';
      case 'medium':
        return 'bg-brand-yellow-light text-brand-yellow-dark border-brand-yellow-light';
      case 'low':
        return 'bg-brand-blue-light text-brand-blue-dark border-brand-blue-light';
      default:
        return 'bg-slate-100 text-slate-600 border-slate-100';
    }
  };

  // Color classes for Status
  const getStatusClasses = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'in-progress':
        return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'pending':
      default:
        return 'bg-slate-100 text-slate-500 border-slate-200';
    }
  };

  return (
    <div
      onClick={onClick}
      className={`p-5 rounded-3xl border transition-all duration-300 cursor-pointer flex flex-col gap-4 animate-fade-in relative overflow-hidden group ${
        isSelected
          ? 'bg-blue-500 border-blue-500 text-white shadow-lg shadow-blue-500/10'
          : 'bg-white border-slate-100 hover:border-slate-200 hover:shadow-premium text-slate-700'
      }`}
    >
      {/* Background slide-up accent on hover for unselected cards */}
      {!isSelected && (
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-50/50 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      )}

      {/* Top row: Category & Priority */}
      <div className="flex items-center justify-between z-10">
        <span
          className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border font-sans ${
            isSelected
              ? 'bg-white/20 text-white border-white/10'
              : 'bg-slate-50 text-slate-400 border-slate-100'
          }`}
        >
          {task.category || 'General'}
        </span>
        
        <span
          className={`text-xs font-bold px-2.5 py-1 rounded-lg border uppercase tracking-wide font-sans ${
            isSelected 
              ? 'bg-white/20 text-white border-white/10' 
              : getPriorityClasses(task.priority)
          }`}
        >
          {task.priority}
        </span>
      </div>

      {/* Title & Description */}
      <div className="flex flex-col gap-1 z-10">
        <h4 className={`text-base font-bold tracking-tight leading-snug font-outfit truncate ${
          isSelected ? 'text-white' : 'text-slate-800'
        }`}>
          {task.title}
        </h4>
        <p className={`text-xs font-sans line-clamp-2 leading-relaxed ${
          isSelected ? 'text-blue-100' : 'text-slate-400'
        }`}>
          {task.description || 'No description provided.'}
        </p>
      </div>

      {/* Bottom row: Due Date & Status Icon */}
      <div className="flex items-center justify-between mt-1 pt-3 border-t border-dashed z-10 font-sans ${
        isSelected ? 'border-white/20' : 'border-slate-100'
      }">
        <div className="flex items-center gap-2 text-xs">
          {isOverdue() ? (
            <div className={`flex items-center gap-1.5 font-bold ${isSelected ? 'text-white' : 'text-rose-500'}`}>
              <Clock size={14} className="shrink-0 animate-pulse" />
              <span>Overdue</span>
            </div>
          ) : (
            <div className={`flex items-center gap-1.5 ${isSelected ? 'text-blue-100' : 'text-slate-400'}`}>
              <Calendar size={14} className="shrink-0" />
              <span>{formatDate(task.dueDate)}</span>
            </div>
          )}
        </div>

        {/* Quick check/uncheck circle */}
        <button
          onClick={(e) => {
            e.stopPropagation(); // Avoid triggering card selection onClick
            onStatusChange(task._id, task.status === 'completed' ? 'pending' : 'completed');
          }}
          className={`p-1.5 rounded-xl transition-all ${
            isSelected
              ? 'hover:bg-white/20 text-white'
              : 'hover:bg-slate-50 text-slate-400 hover:text-slate-600'
          }`}
        >
          {task.status === 'completed' ? (
            <CheckCircle2 size={18} className={isSelected ? 'text-white' : 'text-emerald-500'} />
          ) : (
            <Circle size={18} />
          )}
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
