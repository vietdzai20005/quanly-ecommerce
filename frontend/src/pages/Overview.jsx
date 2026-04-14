import { Package, Users, TrendingUp, ShoppingCart, ArrowUpRight } from 'lucide-react';
import StatsCard from '../components/Dashboard/StatsCard';
import CategoryChart from '../components/Dashboard/CategoryChart';
import useFetch from '../hooks/useFetch';
import { fetchDashboardStats } from '../services/dashboardService';

export default function Overview() {
  const { data, loading, error } = useFetch(fetchDashboardStats, [
    fetchDashboardStats,
  ]);

  if (error) {
    return (
      <div className="p-6 bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-950 dark:to-orange-950 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-300 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-200 rounded-lg flex items-center justify-center">
            <span className="text-lg">⚠️</span>
          </div>
          <div>
            <p className="font-semibold">Lỗi tải dữ liệu</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  const stats = data?.data || {};

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">Tổng quan</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">
            ✨ Chào mừng trở lại! Dưới đây là thống kê thời gian thực của doanh nghiệp.
          </p>
        </div>
        <div className="text-sm text-slate-500">
          Cập nhật: {new Date().toLocaleTimeString('vi-VN')}
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          icon={Package}
          title="Sản phẩm"
          value={stats.totalProducts || 0}
          change={12}
          isLoading={loading}
          color="indigo"
        />
        <StatsCard
          icon={Users}
          title="Người dùng"
          value={stats.totalUsers || 0}
          change={8}
          isLoading={loading}
          color="blue"
        />
        <StatsCard
          icon={TrendingUp}
          title="Giá trị kho"
          value={
            stats.totalInventoryValue
              ? `$${(stats.totalInventoryValue / 1000).toFixed(1)}K`
              : '$0'
          }
          change={5}
          isLoading={loading}
          color="purple"
        />
        <StatsCard
          icon={ShoppingCart}
          title="Tổng carts"
          value={
            stats.totalCartValue
              ? `$${(stats.totalCartValue / 1000).toFixed(1)}K`
              : '$0'
          }
          change={15}
          isLoading={loading}
          color="emerald"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CategoryChart data={stats.categoryStats} isLoading={loading} />
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 shadow-sm hover:shadow-md transition-shadow">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Thống kê nhanh</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Tóm tắt các chỉ số chính</p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-indigo-50 to-indigo-100/50 dark:from-indigo-950/30 dark:to-indigo-900/20 rounded-xl border border-indigo-200/50 dark:border-indigo-800/50">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-300">Tổng đơn hàng</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">1,234</p>
                </div>
                <div className="p-3 bg-indigo-500/20 dark:bg-indigo-500/30 rounded-xl">
                  <ArrowUpRight className="text-indigo-600 dark:text-indigo-400" size={24} />
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-emerald-50 to-emerald-100/50 dark:from-emerald-950/30 dark:to-emerald-900/20 rounded-xl border border-emerald-200/50 dark:border-emerald-800/50">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-300">Doanh thu</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">$45.2K</p>
                </div>
                <div className="p-3 bg-emerald-500/20 dark:bg-emerald-500/30 rounded-xl">
                  <ArrowUpRight className="text-emerald-600 dark:text-emerald-400" size={24} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
