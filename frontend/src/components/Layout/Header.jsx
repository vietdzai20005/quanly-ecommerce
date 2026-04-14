import { Menu, Bell, User, Search, Moon, Sun, LogOut } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDarkMode } from '../../context/DarkModeContext';

export default function Header({ onMenuClick }) {
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    setShowUserMenu(false);
    navigate('/login');
  };

  return (
    <header className="h-20 bg-gradient-to-r from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 border-b border-slate-200/50 dark:border-slate-700/50 flex items-center justify-between px-8 sticky top-0 z-20 shadow-sm backdrop-blur-md bg-opacity-95 dark:bg-opacity-95 transition-colors">
      {/* Left Side - Logo & Menu */}
      <div className="flex items-center gap-6">
        <button
          onClick={onMenuClick}
          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-slate-600 dark:text-slate-400 lg:hidden transition-all hover:text-indigo-600 dark:hover:text-indigo-400"
        >
          <Menu size={22} />
        </button>
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
            Dashboard
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Quản lý doanh nghiệp</p>
        </div>
      </div>

      {/* Right Side - Search & Actions */}
      <div className="flex items-center gap-6">
        {/* Search Bar */}
        <div className="hidden md:flex items-center gap-3 bg-slate-100/80 dark:bg-slate-800/50 backdrop-blur-sm rounded-xl px-5 py-2.5 w-72 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 transition-all focus-within:bg-slate-200 dark:focus-within:bg-slate-700 focus-within:ring-2 focus-within:ring-indigo-500/30">
          <Search size={18} className="text-slate-400 dark:text-slate-500" />
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm, người dùng..."
            className="bg-transparent outline-none text-sm text-slate-700 dark:text-slate-300 placeholder-slate-500 dark:placeholder-slate-400 flex-1"
          />
        </div>

        {/* Notification & User */}
        <div className="flex items-center gap-5">
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-slate-600 dark:text-slate-400 transition-all group"
            title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
          >
            {isDarkMode ? (
              <Sun size={20} className="group-hover:text-yellow-500 transition-colors" />
            ) : (
              <Moon size={20} className="group-hover:text-indigo-600 transition-colors" />
            )}
          </button>

          <button className="p-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-slate-600 dark:text-slate-400 relative transition-all group">
            <Bell size={20} className="group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors" />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-gradient-to-r from-red-500 to-red-600 rounded-full shadow-lg shadow-red-500/50 animate-pulse"></span>
          </button>

          <div className="w-px h-6 bg-slate-300/30 dark:bg-slate-700/30"></div>

          {/* User Menu */}
          <div className="relative">
            <button 
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-3 p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-slate-600 dark:text-slate-400 transition-all group"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white shadow-lg">
                <User size={18} />
              </div>
              <span className="hidden md:inline text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-slate-100">
                Admin
              </span>
            </button>

            {/* Dropdown Menu */}
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl dark:shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden z-50">
                <div className="p-3 border-b border-slate-200 dark:border-slate-700">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">admin@example.com</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Quản trị viên</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2.5 text-left text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 flex items-center gap-2 transition-colors border-t border-slate-200 dark:border-slate-700"
                >
                  <LogOut size={16} />
                  Đăng xuất
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
