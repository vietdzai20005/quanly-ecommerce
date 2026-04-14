import { DollarSign, TrendingUp, TrendingDown, Wallet } from 'lucide-react';

const mockTransactions = [
  { id: 1, type: 'income', desc: 'Bán hàng', amount: '$1,250', date: '2026-04-14' },
  { id: 2, type: 'expense', desc: 'Nhập hàng', amount: '-$800', date: '2026-04-14' },
  { id: 3, type: 'income', desc: 'Bán hàng', amount: '$2,100', date: '2026-04-13' },
];

export default function Finance() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
          Số quỹ
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">💳 Quản lý dòng tiền, thu chi</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-emerald-100 dark:from-emerald-950/40 to-emerald-200 dark:to-emerald-900/20 border border-emerald-300 dark:border-emerald-800/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Wallet className="text-emerald-600" size={24} />
            <h3 className="font-bold text-slate-900 dark:text-white">Tổng thu</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">$45,230</p>
        </div>
        <div className="bg-gradient-to-br from-red-100 dark:from-red-950/40 to-red-200 dark:to-red-900/20 border border-red-300 dark:border-red-800/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <TrendingDown className="text-red-600" size={24} />
            <h3 className="font-bold text-slate-900 dark:text-white">Tổng chi</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">$18,500</p>
        </div>
        <div className="bg-gradient-to-br from-blue-100 dark:from-blue-950/40 to-blue-200 dark:to-blue-900/20 border border-blue-300 dark:border-blue-800/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="text-blue-600" size={24} />
            <h3 className="font-bold text-slate-900 dark:text-white">Lợi nhuận</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">$26,730</p>
        </div>
        <div className="bg-gradient-to-br from-purple-100 dark:from-purple-950/40 to-purple-200 dark:to-purple-900/20 border border-purple-300 dark:border-purple-800/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <DollarSign className="text-purple-600" size={24} />
            <h3 className="font-bold text-slate-900 dark:text-white">Số dư</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">$26,730</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 border-b border-slate-300 dark:border-slate-700">
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Kiểu</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Mô tả</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Số tiền</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Ngày</th>
              </tr>
            </thead>
            <tbody>
              {mockTransactions.map((trans) => (
                <tr key={trans.id} className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                  <td className="px-6 py-5">
                    <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium ${
                      trans.type === 'income' 
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {trans.type === 'income' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                      {trans.type === 'income' ? 'Thu' : 'Chi'}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-slate-700 dark:text-slate-300">{trans.desc}</td>
                  <td className="px-6 py-5 font-bold text-slate-900 dark:text-white">{trans.amount}</td>
                  <td className="px-6 py-5 text-slate-600 dark:text-slate-400">{trans.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
