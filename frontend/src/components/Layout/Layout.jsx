import { useState } from 'react';
import { useDarkMode } from '../../context/DarkModeContext';
import Sidebar from './Sidebar';
import Header from './Header';
import { Menu } from 'lucide-react';

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { isDarkMode } = useDarkMode();

  return (
    <div className={`flex h-screen transition-colors ${
      isDarkMode ? 'bg-slate-950' : 'bg-slate-50'
    }`}>
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        {/* Content Area */}
        <main className={`flex-1 overflow-auto scrollbar-thin ${
          isDarkMode 
            ? 'scrollbar-thumb-slate-700 scrollbar-track-slate-800'
            : 'scrollbar-thumb-slate-300 scrollbar-track-slate-100'
        }`}>
          <div className="p-6 md:p-8 max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
