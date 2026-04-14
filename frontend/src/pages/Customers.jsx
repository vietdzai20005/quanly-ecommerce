import { Users, MapPin, ShoppingBag } from 'lucide-react';
import Button from '../components/Common/Button';

const mockCustomers = [
  { id: 1, name: 'Trần Hùng', email: 'hung@example.com', orders: 5, spent: '$2,450', lastOrder: '2026-04-14' },
  { id: 2, name: 'Võ Minh', email: 'minh@example.com', orders: 12, spent: '$8,750', lastOrder: '2026-04-13' },
  { id: 3, name: 'Lê Phương', email: 'phuong@example.com', orders: 3, spent: '$1,200', lastOrder: '2026-04-12' },
];

export default function Customers() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
          Quản lý Khách hàng
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">👥 Thông tin khách hàng và lịch sử mua hàng</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-300 dark:border-blue-800/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Users className="text-blue-600" size={24} />
            <h3 className="font-bold text-slate-900 dark:text-white">Tổng khách</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">1,250</p>
        </div>
        <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <ShoppingBag className="text-emerald-600" size={24} />
            <h3 className="font-bold text-slate-900 dark:text-white">Khách mới</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">48</p>
        </div>
        <div className="bg-purple-50 dark:bg-purple-950/30 border border-purple-300 dark:border-purple-800/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="text-purple-600" size={24} />
            <h3 className="font-bold text-slate-900 dark:text-white">Địa phương</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">28</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 border-b border-slate-300 dark:border-slate-700">
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Tên</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Email</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Đơn hàng</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Tổng chi</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Lần cuối</th>
              </tr>
            </thead>
            <tbody>
              {mockCustomers.map((cust) => (
                <tr key={cust.id} className="border-b border-slate-200 dark:border-slate-700 hover:bg-indigo-50/50 dark:hover:bg-slate-700/50 transition-colors">
                  <td className="px-6 py-5 font-semibold text-slate-900 dark:text-white">{cust.name}</td>
                  <td className="px-6 py-5 text-slate-700 dark:text-slate-300">{cust.email}</td>
                  <td className="px-6 py-5 dark:text-slate-300">{cust.orders}</td>
                  <td className="px-6 py-5 font-bold text-slate-900 dark:text-white">{cust.spent}</td>
                  <td className="px-6 py-5 text-slate-600 dark:text-slate-400">{cust.lastOrder}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
