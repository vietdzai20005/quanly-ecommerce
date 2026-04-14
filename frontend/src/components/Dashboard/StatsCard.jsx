import Card from '../Common/Card';
import { TrendingUp, TrendingDown } from 'lucide-react';

const colorGradients = {
  indigo: {
    bg: 'bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-950 dark:to-indigo-900',
    icon: 'bg-indigo-500/20 dark:bg-indigo-500/30 text-indigo-600 dark:text-indigo-400',
    border: 'border-indigo-200/50 dark:border-indigo-800/50',
    badge: 'bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-200',
  },
  blue: {
    bg: 'bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900',
    icon: 'bg-blue-500/20 dark:bg-blue-500/30 text-blue-600 dark:text-blue-400',
    border: 'border-blue-200/50 dark:border-blue-800/50',
    badge: 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200',
  },
  purple: {
    bg: 'bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900',
    icon: 'bg-purple-500/20 dark:bg-purple-500/30 text-purple-600 dark:text-purple-400',
    border: 'border-purple-200/50 dark:border-purple-800/50',
    badge: 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-200',
  },
  emerald: {
    bg: 'bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950 dark:to-emerald-900',
    icon: 'bg-emerald-500/20 dark:bg-emerald-500/30 text-emerald-600 dark:text-emerald-400',
    border: 'border-emerald-200/50 dark:border-emerald-800/50',
    badge: 'bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-200',
  },
};

export default function StatsCard({
  icon: Icon,
  title,
  value,
  change,
  isLoading,
  color = 'indigo',
}) {
  const colors = colorGradients[color] || colorGradients.indigo;

  if (isLoading) {
    return (
      <div className={`${colors.bg} ${colors.border} rounded-2xl border p-7 shadow-sm`}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className={`w-14 h-14 ${colors.icon} rounded-xl animate-pulse`} />
            <div className="w-16 h-6 bg-slate-200 rounded animate-pulse" />
          </div>
          <div className="space-y-2">
            <div className="h-4 bg-slate-200 rounded w-1/2 animate-pulse" />
            <div className="h-8 bg-slate-300 rounded w-2/3 animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  const isPositive = change >= 0;

  return (
    <div className={`${colors.bg} ${colors.border} rounded-2xl border p-7 shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-105`}>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className={`p-3 ${colors.icon} rounded-xl`}>
            <Icon size={28} />
          </div>
          {change !== undefined && (
            <div
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold text-sm ${
                isPositive
                  ? 'bg-green-500/20 dark:bg-green-500/30 text-green-700 dark:text-green-400'
                  : 'bg-red-500/20 dark:bg-red-500/30 text-red-700 dark:text-red-400'
              }`}
            >
              {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              {change >= 0 ? '+' : ''}{change}%
            </div>
          )}
        </div>

        {/* Content */}
        <div>
          <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-2">{title}</p>
          <p className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}
