import { useState, useEffect } from 'react';
import { Edit2, Plus, Download } from 'lucide-react';
import Button from '../components/Common/Button';
import { fetchProducts } from '../services/productService';
import { exportPricing } from '../utils/exportUtils';

export default function Pricing() {
  const [pricings, setPricings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      try {
        const data = await fetchProducts(100, 0, '');
        const products = data?.data?.products || [];
        
        // Calculate pricing tiers based on product price
        const pricingData = products.map((product) => ({
          id: product.id,
          productName: product.title,
          category: product.category,
          thumbnail: product.thumbnail,
          basePrice: product.price,
          retail: product.price, // Giá gốc = Giá lẻ
          wholesale: (product.price * 0.85).toFixed(2), // 85% của giá gốc
          bulk: (product.price * 0.70).toFixed(2), // 70% của giá gốc
        }));
        setPricings(pricingData);
      } catch (error) {
        console.log('Failed to load products:', error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
            Bảng Giá
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">💰 Quản lý giá bán lẻ, bán buôn, và giá khối</p>
        </div>
        <div className="flex items-center gap-3">
          <Button className="flex items-center gap-2">
            <Plus size={18} />
            Thêm giá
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
                    exportPricing(pricings, 'excel');
                    setShowExportMenu(false);
                  }}
                  className="w-full text-left px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-medium rounded-t-lg"
                >
                  📊 Xuất Excel
                </button>
                <button
                  onClick={() => {
                    exportPricing(pricings, 'pdf');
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

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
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
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Giá lẻ</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Giá buôn</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Giá khối</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Hành động</th>
                </tr>
              </thead>
              <tbody>
                {pricings.map((price) => (
                  <tr key={price.id} className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        {price.thumbnail && (
                          <img 
                            src={price.thumbnail} 
                            alt={price.productName}
                            className="w-10 h-10 rounded object-cover"
                          />
                        )}
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">{price.productName}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{price.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="px-3 py-1.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg font-bold">
                        ${parseFloat(price.retail).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="px-3 py-1.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-lg font-bold">
                        ${parseFloat(price.wholesale).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="px-3 py-1.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg font-bold">
                        ${parseFloat(price.bulk).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <Button size="sm" variant="secondary" className="flex items-center gap-1">
                        <Edit2 size={16} /> Sửa
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
