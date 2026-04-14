import { Link, useLocation } from 'react-router-dom';
import { useDarkMode } from '../../context/DarkModeContext';
import { 
  BarChart3, Package, Users, LogOut, X, Zap, 
  ShoppingCart, Truck, Tag, Boxes, DollarSign, 
  TrendingUp, Gift, Settings
} from 'lucide-react';

export default function Sidebar({ isOpen, setIsOpen }) {
  const location = useLocation();
  const { isDarkMode } = useDarkMode();

  const menuItems = [
    { section: 'Quản lý chính', items: [
      { path: '/', icon: BarChart3, label: 'Tổng quan', badge: null },
      { path: '/orders', icon: ShoppingCart, label: 'Đơn hàng', badge: '12' },
      { path: '/shipping', icon: Truck, label: 'Vận chuyển', badge: null },
    ]},
    { section: 'Sản phẩm & Kho', items: [
      { path: '/products', icon: Package, label: 'Sản phẩm', badge: null },
      { path: '/categories', icon: Tag, label: 'Danh mục', badge: null },
      { path: '/pricing', icon: DollarSign, label: 'Bảng giá', badge: null },
      { path: '/inventory', icon: Boxes, label: 'Quản lý kho', badge: null },
    ]},
    { section: 'Khách hàng & Kinh doanh', items: [
      { path: '/customers', icon: Users, label: 'Khách hàng', badge: null },
      { path: '/promotions', icon: Gift, label: 'Khuyến mại', badge: null },
    ]},
    { section: 'Tài chính & Báo cáo', items: [
      { path: '/finance', icon: TrendingUp, label: 'Số quỹ', badge: null },
      { path: '/reports', icon: BarChart3, label: 'Báo cáo', badge: null },
    ]},
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Sidebar Background Overlay (Mobile) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-30 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-72 bg-gradient-to-b transition-all duration-300 transform shadow-2xl ${
          isDarkMode 
            ? 'from-slate-900 via-slate-800 to-slate-900 text-white'
            : 'from-white via-slate-50 to-white text-slate-900 border-r border-slate-200'
        } ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo */}
        <div className={`flex items-center justify-between h-20 px-6 border-b transition-colors ${
          isDarkMode 
            ? 'border-slate-700/50'
            : 'border-slate-200'
        } backdrop-blur-sm`}>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg shadow-lg">
              <Zap className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">AdminHub</h1>
              <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Dashboard Pro</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className={`lg:hidden p-2 rounded-lg transition-all ${
              isDarkMode
                ? 'text-slate-400 hover:text-white hover:bg-slate-700'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
            }`}
          >
            <X size={20} />
          </button>
        </div>

        {/* Menu */}
        <nav className="p-4 space-y-6 mt-8 overflow-y-auto flex-1">
          {menuItems.map((section) => (
            <div key={section.section}>
              <h3 className={`px-4 text-xs font-bold uppercase tracking-wider mb-3 transition-colors ${
                isDarkMode ? 'text-slate-400' : 'text-slate-500'
              }`}>
                {section.section}
              </h3>
              <div className="space-y-2">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.path);

                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-300 group ${
                        active
                          ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30'
                          : isDarkMode
                          ? 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
                          : 'text-slate-700 hover:bg-slate-200 hover:text-slate-900'
                      }`}
                    >
                      <div className={`p-2 rounded-lg transition-all ${
                        active
                          ? 'bg-white/20'
                          : isDarkMode
                          ? 'group-hover:bg-slate-600/50'
                          : 'group-hover:bg-slate-300/50'
                      }`}>
                        <Icon size={18} />
                      </div>
                      <span className="font-medium text-sm flex-1">{item.label}</span>
                      {item.badge && (
                        <span className="flex items-center justify-center w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full animate-pulse">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Divider */}
        <div className={`mx-6 my-8 border-t transition-colors ${
          isDarkMode ? 'border-slate-700/50' : 'border-slate-200'
        }`}></div>

        {/* Footer */}
        <div className="p-6">
          <button className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all duration-300 group ${
            isDarkMode
              ? 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
              : 'text-slate-700 hover:bg-slate-200 hover:text-slate-900'
          }`}>
            <div className={`p-2 rounded-lg transition-all ${
              isDarkMode
                ? 'group-hover:bg-slate-600/50'
                : 'group-hover:bg-slate-300/50'
            }`}>
              <LogOut size={20} />
            </div>
            <span className="font-semibold text-sm">Đăng xuất</span>
          </button>
        </div>
      </aside>
    </>
  );
}
