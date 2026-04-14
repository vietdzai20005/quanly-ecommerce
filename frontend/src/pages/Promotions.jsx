import { Gift, Zap, Edit2, Plus } from 'lucide-react';
import Button from '../components/Common/Button';

const mockPromotions = [
  { id: 1, code: 'SAVE20', type: 'Percentage', value: '20%', expiry: '2026-05-14', uses: '145/200' },
  { id: 2, code: 'SUMMER50', type: 'Fixed', value: '$50', expiry: '2026-06-30', uses: '312/500' },
  { id: 3, code: 'FREESHIP', type: 'Shipping', value: 'Free', expiry: '2026-05-30', uses: '89/∞' },
];

export default function Promotions() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
            Khuyến mại & Coupon
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">🎁 Tạo và quản lý mã giảm giá</p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus size={18} />
          Tạo Coupon
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-indigo-100 dark:from-indigo-950/40 to-indigo-200 dark:to-indigo-900/20 border border-indigo-300 dark:border-indigo-800/50 rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-4">
            <Gift className="text-indigo-600" size={28} />
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Khuyến mại hoạt động</h3>
          </div>
          <p className="text-4xl font-bold text-slate-900 dark:text-white">3</p>
          <p className="text-sm text-slate-700 dark:text-slate-400 mt-2 font-semibold">Các chương trình đang chạy</p>
        </div>
        <div className="bg-gradient-to-br from-emerald-100 dark:from-emerald-950/40 to-emerald-200 dark:to-emerald-900/20 border border-emerald-300 dark:border-emerald-800/50 rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="text-emerald-600" size={28} />
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Tổng giảm giá</h3>
          </div>
          <p className="text-4xl font-bold text-slate-900 dark:text-white">$12,450</p>
          <p className="text-sm text-slate-700 dark:text-slate-400 mt-2 font-semibold">Tổng giá trị giảm</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 border-b border-slate-300 dark:border-slate-700">
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Mã</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Loại</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Giá trị</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Hết hạn</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Sử dụng</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {mockPromotions.map((promo) => (
                <tr key={promo.id} className="border-b border-slate-200 dark:border-slate-700 hover:bg-indigo-50/50 dark:hover:bg-slate-700/50 transition-colors">
                  <td className="px-6 py-5 font-mono font-bold text-slate-900 dark:text-white">{promo.code}</td>
                  <td className="px-6 py-5">
                    <span className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium">{promo.type}</span>
                  </td>
                  <td className="px-6 py-5 font-bold text-slate-900 dark:text-white">{promo.value}</td>
                  <td className="px-6 py-5 text-slate-600 dark:text-slate-400">{promo.expiry}</td>
                  <td className="px-6 py-5 text-slate-700 dark:text-slate-300">{promo.uses}</td>
                  <td className="px-6 py-5">
                    <Button size="sm" variant="secondary" className="flex items-center gap-1">
                      <Edit2 size={16} />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
