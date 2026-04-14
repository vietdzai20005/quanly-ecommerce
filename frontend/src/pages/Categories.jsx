import { useState, useEffect } from 'react';
import { Edit2, Trash2, Plus, Download } from 'lucide-react';
import Button from '../components/Common/Button';
import { fetchProducts } from '../services/productService';
import { exportCategories } from '../utils/exportUtils';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);

  useEffect(() => {
    const loadCategories = async () => {
      setLoading(true);
      try {
        const data = await fetchProducts(500, 0, '');
        const products = data?.data?.products || [];
        
        // Group products by category
        const categoryMap = {};
        products.forEach((product) => {
          if (!categoryMap[product.category]) {
            categoryMap[product.category] = {
              name: product.category,
              products: 0,
              totalRevenue: 0,
            };
          }
          categoryMap[product.category].products += 1;
          categoryMap[product.category].totalRevenue += product.price || 0;
        });

        // Convert to array and sort by revenue descending
        const categoriesArray = Object.values(categoryMap).map((cat, idx) => ({
          id: idx + 1,
          name: cat.name,
          products: cat.products,
          revenue: `$${cat.totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 0 })}`,
        }));

        setCategories(categoriesArray.sort((a, b) => parseFloat(b.revenue.replace(/[$,]/g, '')) - parseFloat(a.revenue.replace(/[$,]/g, ''))));
      } catch (error) {
        console.log('Failed to load categories:', error);
      } finally {
        setLoading(false);
      }
    };
    loadCategories();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
            Danh mục Sản phẩm
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">📂 Phân loại và quản lý các danh mục</p>
        </div>
        <div className="flex items-center gap-3">
          <Button className="flex items-center gap-2">
            <Plus size={18} />
            Thêm danh mục
          </Button>
          <div className="relative">
            <button
              onClick={() => setShowExportMenu(!showExportMenu)}
              className="flex items-center gap-2 px-4 py-3 bg-slate-600 hover:bg-slate-700 dark:bg-slate-600 dark:hover:bg-slate-700 text-white font-semibold rounded-xl transition-all shadow-lg"
            >
              <Download size={18} />
            </button>
            {showExportMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-700 rounded-lg shadow-xl border border-slate-200 dark:border-slate-600 z-50">
                <button
                  onClick={() => {
                    exportCategories(categories, 'excel');
                    setShowExportMenu(false);
                  }}
                  className="w-full text-left px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-medium rounded-t-lg"
                >
                  📊 Xuất Excel
                </button>
                <button
                  onClick={() => {
                    exportCategories(categories, 'pdf');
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
      </div>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-slate-600 dark:text-slate-400">Đang tải dữ liệu...</p>
        </div>
      ) : (
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 border-b border-slate-300 dark:border-slate-700">
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Tên danh mục</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Số sản phẩm</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Doanh thu</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => (
                <tr key={cat.id} className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                  <td className="px-6 py-5 font-semibold text-slate-900 dark:text-white">{cat.name}</td>
                  <td className="px-6 py-5 text-slate-700 dark:text-slate-300">{cat.products}</td>
                  <td className="px-6 py-5 font-bold text-slate-900 dark:text-white">{cat.revenue}</td>
                  <td className="px-6 py-5 flex gap-2">
                    <Button size="sm" variant="secondary" className="flex items-center gap-1">
                      <Edit2 size={16} /> Sửa
                    </Button>
                    <Button size="sm" variant="danger" className="flex items-center gap-1">
                      <Trash2 size={16} />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      )}
    </div>
  );
}
