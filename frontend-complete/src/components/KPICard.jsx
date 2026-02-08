import React from 'react';
import { TrendingUp, TrendingDown, Minus, DollarSign, Percent, Target, BarChart3 } from 'lucide-react';

const KPICard = ({ title, value, change, icon, trend, darkMode }) => {
  const getIcon = () => {
    const iconClass = "w-6 h-6";
    switch (icon) {
      case 'dollar':
        return <DollarSign className={iconClass} />;
      case 'percent':
        return <Percent className={iconClass} />;
      case 'growth':
        return <BarChart3 className={iconClass} />;
      case 'target':
        return <Target className={iconClass} />;
      default:
        return <TrendingUp className={iconClass} />;
    }
  };

  const getTrendIcon = () => {
    const iconClass = "w-4 h-4";
    switch (trend) {
      case 'up':
        return <TrendingUp className={iconClass} />;
      case 'down':
        return <TrendingDown className={iconClass} />;
      default:
        return <Minus className={iconClass} />;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up':
        return 'text-green-600';
      case 'down':
        return 'text-red-600';
      default:
        return darkMode ? 'text-slate-400' : 'text-slate-600';
    }
  };

  const getBgColor = () => {
    switch (icon) {
      case 'dollar':
        return 'from-emerald-500 to-teal-600';
      case 'percent':
        return 'from-blue-500 to-indigo-600';
      case 'growth':
        return 'from-amber-500 to-orange-600';
      case 'target':
        return 'from-purple-500 to-pink-600';
      default:
        return 'from-teal-500 to-cyan-600';
    }
  };

  return (
    <div
      className={`${
        darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
      } border rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 group cursor-pointer transform hover:-translate-y-1`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${getBgColor()} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
          <div className="text-white">
            {getIcon()}
          </div>
        </div>
        <div className={`flex items-center space-x-1 px-2 py-1 rounded-full ${
          trend === 'up' ? 'bg-green-100 text-green-700' :
          trend === 'down' ? 'bg-red-100 text-red-700' :
          darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'
        }`}>
          {getTrendIcon()}
          <span className="text-xs font-semibold">
            {Math.abs(change).toFixed(1)}%
          </span>
        </div>
      </div>
      
      <div>
        <p className={`text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'} mb-1`}>
          {title}
        </p>
        <p className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'} tracking-tight`}>
          {value}
        </p>
      </div>

      {/* Decorative gradient line */}
      <div className={`mt-4 h-1 rounded-full bg-gradient-to-r ${getBgColor()} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
    </div>
  );
};

export default KPICard;
