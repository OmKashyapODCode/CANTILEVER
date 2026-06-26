import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, CheckSquare, FolderHeart, Settings, LogOut, User, X } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => {
  const { user, logout } = useAuth();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tasks', label: 'All Tasks', icon: CheckSquare },
    { id: 'categories', label: 'Categories', icon: FolderHeart },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-slate-900/30 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300 animate-fade-in"
        />
      )}

      {/* Sidebar Sidebar */}
      <aside
        className={`fixed top-0 bottom-0 left-0 bg-white border-r border-slate-100 flex flex-col z-50 transition-all duration-300 w-[280px] lg:translate-x-0 font-outfit ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header Header */}
        <div className="p-6 flex items-center justify-between border-b border-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-500 text-white flex items-center justify-center font-bold shadow-md shadow-blue-100">
              TF
            </div>
            <span className="text-xl font-bold text-slate-800">TaskFlow</span>
          </div>
          
          {/* Mobile close button */}
          <button 
            onClick={() => setIsOpen(false)}
            className="p-1.5 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-slate-600 lg:hidden transition-all"
          >
            <X size={18} />
          </button>
        </div>

        {/* User Profile */}
        <div className="p-6 border-b border-slate-50 bg-slate-50/40">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg shadow-sm">
              {user?.username ? user.username.charAt(0).toUpperCase() : <User size={20} />}
            </div>
            <div className="overflow-hidden">
              <h4 className="font-bold text-slate-800 truncate leading-snug">{user?.username || 'User'}</h4>
              <p className="text-xs text-slate-400 font-sans truncate mt-0.5">{user?.email || 'user@example.com'}</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4 space-y-1.5 mt-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpen(false); // Close drawer on mobile
                }}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/10'
                    : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50/50'
                }`}
              >
                <Icon size={18} className="shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer Sidebar (Settings & Logout) */}
        <div className="p-4 border-t border-slate-50 space-y-1">
          <button
            onClick={() => {
              setActiveTab('settings');
              setIsOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-semibold transition-all duration-300 ${
              activeTab === 'settings'
                ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/10'
                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50/50'
            }`}
          >
            <Settings size={18} className="shrink-0" />
            <span>Settings</span>
          </button>
          
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-semibold text-rose-500 hover:bg-rose-50/50 hover:text-rose-600 transition-all duration-300 mt-1"
          >
            <LogOut size={18} className="shrink-0" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
