import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import clsx from 'clsx';

export default function StatCard({ label, value, icon: Icon, trend, trendLabel, color = 'coffee' }) {
  const colorClasses = {
    coffee: 'from-coffee-600/20 to-coffee-800/10 border-coffee-700/30',
    green: 'from-emerald-600/20 to-emerald-800/10 border-emerald-700/30',
    blue: 'from-blue-600/20 to-blue-800/10 border-blue-700/30',
    amber: 'from-amber-600/20 to-amber-800/10 border-amber-700/30',
    red: 'from-red-600/20 to-red-800/10 border-red-700/30',
  };

  const iconColors = {
    coffee: 'text-coffee-400',
    green: 'text-emerald-400',
    blue: 'text-blue-400',
    amber: 'text-amber-400',
    red: 'text-red-400',
  };

  return (
    <div className={clsx(
      'rounded-2xl bg-gradient-to-br border p-5 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl',
      colorClasses[color]
    )}>
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm text-coffee-400 font-medium">{label}</p>
        {Icon && <Icon size={22} className={iconColors[color]} />}
      </div>
      <p className="text-2xl font-bold text-coffee-100 mb-1">{value}</p>
      {trend !== undefined && (
        <div className="flex items-center gap-1">
          {trend > 0 && <TrendingUp size={14} className="text-emerald-400" />}
          {trend < 0 && <TrendingDown size={14} className="text-red-400" />}
          {trend === 0 && <Minus size={14} className="text-coffee-500" />}
          <span className={clsx(
            'text-xs font-medium',
            trend > 0 ? 'text-emerald-400' : trend < 0 ? 'text-red-400' : 'text-coffee-500'
          )}>
            {trendLabel}
          </span>
        </div>
      )}
    </div>
  );
}
