import { Truck, Package, MapPin } from 'lucide-react';
import Button from '../components/Common/Button';

const mockShippings = [
  { id: 1, trackingCode: 'VN12345678', status: 'in_transit', from: 'Kho A', to: 'TP.HCM', weight: '2.5 kg' },
  { id: 2, trackingCode: 'VN12345679', status: 'delivered', from: 'Kho B', to: 'Hà Nội', weight: '1.2 kg' },
  { id: 3, trackingCode: 'VN12345680', status: 'pending', from: 'Kho A', to: 'Đà Nẵng', weight: '3.8 kg' },
];

export default function Shipping() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
          Quản lý Vận chuyển
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">
          🚚 Quản lý mã vận đơn và đơn vị giao hàng
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-300 dark:border-blue-800/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Truck className="text-blue-600" size={24} />
            <h3 className="font-bold text-slate-900 dark:text-white">Đang vận chuyển</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">8</p>
        </div>
        <div className="bg-green-50 dark:bg-green-950/30 border border-green-300 dark:border-green-800/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Package className="text-green-600" size={24} />
            <h3 className="font-bold text-slate-900 dark:text-white">Đã giao</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">156</p>
        </div>
        <div className="bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-300 dark:border-yellow-800/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="text-yellow-600" size={24} />
            <h3 className="font-bold text-slate-900 dark:text-white">Chờ gửi</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">5</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 border-b border-slate-300 dark:border-slate-700">
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Mã vận đơn</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Trạng thái</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Từ</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Đến</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Trọng lượng</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {mockShippings.map((ship) => (
                <tr key={ship.id} className="border-b border-slate-200 dark:border-slate-700 hover:bg-indigo-50/50 dark:hover:bg-slate-700/50 transition-colors">
                  <td className="px-6 py-5 font-mono font-bold text-slate-900 dark:text-white">{ship.trackingCode}</td>
                  <td className="px-6 py-5">
                    <span className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
                      ship.status === 'in_transit' ? 'bg-blue-100 text-blue-700' :
                      ship.status === 'delivered' ? 'bg-green-100 text-green-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {ship.status === 'in_transit' ? 'Đang vận chuyển' :
                       ship.status === 'delivered' ? 'Đã giao' : 'Chờ gửi'}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-slate-700 dark:text-slate-300">{ship.from}</td>
                  <td className="px-6 py-5 text-slate-700 dark:text-slate-300">{ship.to}</td>
                  <td className="px-6 py-5 text-slate-700 dark:text-slate-300">{ship.weight}</td>
                  <td className="px-6 py-5">
                    <Button size="sm" variant="secondary">Theo dõi</Button>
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
