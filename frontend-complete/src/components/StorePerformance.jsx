import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Store, TrendingUp, TrendingDown } from 'lucide-react';

const StorePerformance = ({ stores, darkMode }) => {
  const topStores = stores.slice(0, 8);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} border rounded-lg p-3 shadow-xl`}>
          <p className={`text-sm font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            {data.store_name}
          </p>
          <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            City: {data.city}
          </p>
          <p className={`text-xs font-bold mt-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Forecasted: ${data.forecasted_sales.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </p>
          <p className={`text-xs ${data.variance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            Variance: {data.variance.toFixed(1)}%
          </p>
        </div>
      );
    }
    return null;
  };

  const getBarColor = (variance) => {
    if (variance > 5) return '#10B981';
    if (variance < -5) return '#EF4444';
    return '#3B82F6';
  };

  return (
    <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} border rounded-xl p-6 shadow-md transition-all`}>
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md">
          <Store className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Store Performance
          </h2>
          <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Forecasted sales by location
          </p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={topStores} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#334155' : '#E2E8F0'} />
          <XAxis
            dataKey="store_name"
            tick={{ fill: darkMode ? '#94A3B8' : '#64748B', fontSize: 11 }}
            angle={-45}
            textAnchor="end"
            height={80}
          />
          <YAxis
            tick={{ fill: darkMode ? '#94A3B8' : '#64748B', fontSize: 11 }}
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: darkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.5)' }} />
          <Bar dataKey="forecasted_sales" radius={[8, 8, 0, 0]} maxBarSize={60}>
            {topStores.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getBarColor(entry.variance)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Top Performers List */}
      <div className={`mt-6 pt-4 border-t ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}>
        <p className={`text-xs font-semibold mb-3 ${darkMode ? 'text-slate-400' : 'text-slate-600'} uppercase tracking-wide`}>
          Top 3 Performers
        </p>
        <div className="space-y-2">
          {topStores.slice(0, 3).map((store, index) => (
            <div key={store.store_nbr} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className={`w-6 h-6 rounded-full ${
                  index === 0 ? 'bg-yellow-500' :
                  index === 1 ? 'bg-slate-400' :
                  'bg-amber-700'
                } flex items-center justify-center text-white text-xs font-bold`}>
                  {index + 1}
                </span>
                <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {store.store_name}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  ${(store.forecasted_sales / 1000).toFixed(0)}k
                </span>
                {store.variance >= 0 ? (
                  <TrendingUp className="w-4 h-4 text-green-600" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-600" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StorePerformance;
