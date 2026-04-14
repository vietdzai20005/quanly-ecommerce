import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, BarChart3, Download } from 'lucide-react';
import { fetchProducts } from '../services/productService';
import { exportReports } from '../utils/exportUtils';

export default function Reports() {
  const [products, setProducts] = useState([]);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    netProfit: 0,
    totalSold: 0,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadReports = async () => {
      setLoading(true);
      try {
        const data = await fetchProducts(100, 0, '');
        const allProducts = data?.data?.products || [];
        
        // Calculate statistics
        let totalRevenue = 0;
        let totalProductsSold = 0;
        
        const productsWithStats = allProducts.map((product, index) => {
          // Simulate sold quantity (realistic number based on index)
          const sold = Math.floor(Math.random() * 300) + 50;
          const revenue = (product.price || 0) * sold;
          const netProfit = revenue * 0.3; // Assume 30% profit margin
          const growth = (Math.random() * 20 - 5).toFixed(1); // -5% to +15%
          
          totalRevenue += revenue;
          totalProductsSold += sold;
          
          return {
            id: product.id,
            product: product.title,
            category: product.category,
            thumbnail: product.thumbnail,
            price: product.price,
            sold,
            revenue: `$${revenue.toLocaleString('en-US', { minimumFractionDigits: 0 })}`,
            netProfit,
            growth: parseFloat(growth) >= 0 ? `+${growth}%` : `${growth}%`,
          };
        }).sort((a, b) => b.sold - a.sold).slice(0, 10); // Top 10 best sellers
        
        setProducts(productsWithStats);
        setStats({
          totalRevenue: Math.round(totalRevenue),
          netProfit: Math.round(totalRevenue * 0.3),
          totalSold: totalProductsSold,
        });
      } catch (error) {
        console.log('Failed to load reports:', error);
      } finally {
        setLoading(false);
      }
    };
    loadReports();
  }, []);
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
            Báo cáo
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">📊 Báo cáo lợi nhuận, hàng bán chạy</p>
        </div>
        <div className="relative">
          <button
            onClick={() => setShowExportMenu(!showExportMenu)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl"
          >
            <Download size={20} />
            Xuất báo cáo
          </button>
          {showExportMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-700 rounded-lg shadow-xl border border-slate-200 dark:border-slate-600 z-50">
              <button
                onClick={() => {
                  exportReports(products, 'excel');
                  setShowExportMenu(false);
                }}
                className="w-full text-left px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-medium rounded-t-lg"
              >
                📊 Xuất Excel
              </button>
              <button
                onClick={() => {
                  exportReports(products, 'pdf');
                  setShowExportMenu(false);
                }}
                className="w-full text-left px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-medium rounded-b-lg border-t border-slate-200 dark:border-slate-600"
              >
                📄 Xuất PDF
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-100 dark:from-blue-950/40 to-blue-200 dark:to-blue-900/20 border border-blue-300 dark:border-blue-800/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <BarChart3 className="text-blue-600" size={24} />
            <h3 className="font-bold text-slate-900 dark:text-white">Tổng doanh thu</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">${stats.totalRevenue.toLocaleString('en-US')}</p>
          <p className="text-sm text-blue-700 dark:text-blue-400 mt-2 flex items-center gap-1 font-semibold">
            <TrendingUp size={16} /> +12% so với tháng trước
          </p>
        </div>
        <div className="bg-gradient-to-br from-emerald-100 dark:from-emerald-950/40 to-emerald-200 dark:to-emerald-900/20 border border-emerald-300 dark:border-emerald-800/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="text-emerald-600" size={24} />
            <h3 className="font-bold text-slate-900 dark:text-white">Lợi nhuận ròng</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">${stats.netProfit.toLocaleString('en-US')}</p>
          <p className="text-sm text-emerald-700 dark:text-emerald-400 mt-2 flex items-center gap-1 font-semibold">
            <TrendingUp size={16} /> +18% so với tháng trước
          </p>
        </div>
        <div className="bg-gradient-to-br from-purple-100 dark:from-purple-950/40 to-purple-200 dark:to-purple-900/20 border border-purple-300 dark:border-purple-800/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <BarChart3 className="text-purple-600" size={24} />
            <h3 className="font-bold text-slate-900 dark:text-white">Hàng bán</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{stats.totalSold}</p>
          <p className="text-sm text-purple-600 dark:text-purple-400 mt-2 flex items-center gap-1">
            <TrendingUp size={16} /> +5% so với tháng trước
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-300 dark:border-slate-700">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">📈 Sản phẩm bán chạy</h3>
        </div>
        <div className="overflow-x-auto">
          {loading ? (
            <div className="text-center py-12">
              <p className="text-slate-600 dark:text-slate-400">Đang tải dữ liệu...</p>
            </div>
          ) : (
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 border-b border-slate-300 dark:border-slate-700">
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Sản phẩm</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Lượng bán</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Doanh thu</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Tăng trưởng</th>
              </tr>
            </thead>
            <tbody>
              {products.map((report) => {
                const isPositive = report.growth.startsWith('+');
                return (
                  <tr key={report.id} className="border-b border-slate-200 dark:border-slate-700 hover:bg-indigo-50/50 dark:hover:bg-slate-700/50 transition-colors">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        {report.thumbnail && (
                          <img 
                            src={report.thumbnail} 
                            alt={report.product}
                            className="w-10 h-10 rounded object-cover"
                          />
                        )}
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">{report.product}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{report.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-slate-700 dark:text-slate-300">{report.sold}</td>
                    <td className="px-6 py-5 font-bold text-slate-900 dark:text-white">{report.revenue}</td>
                    <td className="px-6 py-5">
                      <span className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-bold ${
                        isPositive
                          ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                          : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                      }`}>
                        {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                        {report.growth}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          )}
        </div>
      </div>
    </div>
  );
}
