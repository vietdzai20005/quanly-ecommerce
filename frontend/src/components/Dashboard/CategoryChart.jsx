import { BarChart, Bar, Cell, Tooltip, ResponsiveContainer, XAxis, YAxis } from 'recharts';

const COLORS = ['#4f46e5', '#06b6d4', '#ec4899', '#f59e0b', '#10b981', '#8b5cf6', '#ef4444', '#14b8a6'];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700 shadow-lg">
        <p className="font-semibold text-slate-900 dark:text-white">{payload[0].payload.name}</p>
        <p className="text-indigo-600 dark:text-indigo-400 font-bold">{payload[0].value} sản phẩm</p>
      </div>
    );
  }
  return null;
};

export default function CategoryChart({ data, isLoading }) {
  if (isLoading) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 shadow-sm">
        <div className="space-y-4">
          <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-1/3 animate-pulse" />
          <div className="h-80 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse" />
        </div>
      </div>
    );
  }

  if (!data || Object.keys(data).length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 shadow-sm">
        <div className="flex flex-col items-center justify-center h-96">
          <div className="text-4xl mb-3">📊</div>
          <p className="text-slate-500 dark:text-slate-400 font-medium">Không có dữ liệu danh mục</p>
        </div>
      </div>
    );
  }

  const chartData = Object.entries(data)
    .map(([name, value]) => ({
      name: name.length > 15 ? name.substring(0, 12) + '...' : name,
      fullName: name,
      value,
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 8);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 shadow-sm hover:shadow-md transition-shadow">
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            📦 Top Danh mục
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">8 danh mục có sản phẩm nhiều nhất</p>
        </div>
        
        <ResponsiveContainer width="100%" height={320}>
          <BarChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 0, bottom: 60 }}
          >
            <XAxis 
              dataKey="name"
              angle={-45}
              textAnchor="end"
              height={100}
              tick={{ fontSize: 12, fill: '#94a3b8' }}
            />
            <YAxis 
              tick={{ fontSize: 12, fill: '#94a3b8' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="value" fill="#4f46e5" radius={[8, 8, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
          {chartData.slice(0, 4).map((item, index) => (
            <div key={index} className="text-center p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
              <div 
                className="w-full h-1.5 rounded-full mb-2 mx-auto"
                style={{ backgroundColor: COLORS[index % COLORS.length] }}
              />
              <p className="text-xs text-slate-600 dark:text-slate-300 truncate">{item.fullName}</p>
              <p className="text-sm font-bold text-slate-900 dark:text-white">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
