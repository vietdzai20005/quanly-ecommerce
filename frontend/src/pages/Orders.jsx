import { ShoppingCart, Clock, CheckCircle, Truck } from 'lucide-react';
import Button from '../components/Common/Button';

const mockOrders = [
  { id: '#ORD001', customer: 'Trần Hùng', total: '$899', status: 'pending', date: '2026-04-14' },
  { id: '#ORD002', customer: 'Võ Minh', total: '$1,299', status: 'processing', date: '2026-04-13' },
  { id: '#ORD003', customer: 'Lê Phương', total: '$549', status: 'shipped', date: '2026-04-12' },
  { id: '#ORD004', customer: 'Nguyễn Kiên', total: '$2,099', status: 'delivered', date: '2026-04-11' },
  { id: '#ORD005', customer: 'Hoàng Nam', total: '$749', status: 'pending', date: '2026-04-10' },
];

const statusConfig = {
  pending: { bg: 'bg-yellow-100', text: 'text-yellow-700', icon: Clock, label: 'Chờ xử lý' },
  processing: { bg: 'bg-blue-100', text: 'text-blue-700', icon: ShoppingCart, label: 'Đang xử lý' },
  shipped: { bg: 'bg-purple-100', text: 'text-purple-700', icon: Truck, label: 'Đã gửi' },
  delivered: { bg: 'bg-green-100', text: 'text-green-700', icon: CheckCircle, label: 'Đã giao' },
};

export default function Orders() {
  const pendingCount = mockOrders.filter(o => o.status === 'pending').length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
          Quản lý Đơn hàng
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">
          🛒 Quản lý tất cả đơn hàng và trạng thái xử lý
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-300 dark:border-yellow-800/50 rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-400">Chờ xử lý</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{pendingCount}</p>
            </div>
            <Clock className="text-yellow-600 dark:text-yellow-500" size={32} />
          </div>
        </div>
        <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-300 dark:border-blue-800/50 rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-400">Đang xử lý</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">3</p>
            </div>
            <ShoppingCart className="text-blue-600 dark:text-blue-500" size={32} />
          </div>
        </div>
        <div className="bg-purple-50 dark:bg-purple-950/30 border border-purple-300 dark:border-purple-800/50 rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-400">Đã gửi</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">8</p>
            </div>
            <Truck className="text-purple-600 dark:text-purple-500" size={32} />
          </div>
        </div>
        <div className="bg-green-50 dark:bg-green-950/30 border border-green-300 dark:border-green-800/50 rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-400">Hoàn thành</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">142</p>
            </div>
            <CheckCircle className="text-green-600 dark:text-green-500" size={32} />
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 border-b border-slate-300 dark:border-slate-700">
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Mã đơn</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Khách hàng</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Tổng tiền</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Trạng thái</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Ngày</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {mockOrders.map((order) => {
                const config = statusConfig[order.status];
                const StatusIcon = config.icon;
                
                return (
                  <tr key={order.id} className="border-b border-slate-200 dark:border-slate-700 hover:bg-indigo-50/50 dark:hover:bg-slate-700/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-slate-900 dark:text-white">{order.id}</td>
                    <td className="px-6 py-5 text-slate-700 dark:text-slate-300">{order.customer}</td>
                    <td className="px-6 py-5 font-bold text-slate-900 dark:text-white">{order.total}</td>
                    <td className="px-6 py-5">
                      <span className={`inline-flex items-center gap-2 px-3 py-1.5 ${config.bg} ${config.text} text-sm font-medium rounded-lg`}>
                        <StatusIcon size={16} />
                        {config.label}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-slate-600 dark:text-slate-400">{order.date}</td>
                    <td className="px-6 py-5">
                      <Button size="sm" variant="secondary">Chi tiết</Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
