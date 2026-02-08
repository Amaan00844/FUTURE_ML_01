import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Package, TrendingUp } from 'lucide-react';

const ProductPerformance = ({ products, darkMode }) => {
  const topProducts = products.slice(0, 6);

  const COLORS = ['#0D7377', '#14FFEC', '#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} border rounded-lg p-3 shadow-xl`}>
          <p className={`text-sm font-bold mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            {data.name}
          </p>
          <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Sales: ${data.value.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </p>
          <p className={`text-xs font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            {data.payload.contribution_percentage.toFixed(1)}% of total
          </p>
        </div>
      );
    }
    return null;
  };

  const chartData = topProducts.map((product) => ({
    name: product.family,
    value: product.forecasted_sales,
    contribution_percentage: product.contribution_percentage,
  }));

  return (
    <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} border rounded-xl p-6 shadow-md transition-all`}>
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center shadow-md">
          <Package className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Product Family Mix
          </h2>
          <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Revenue contribution by category
          </p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={90}
            innerRadius={60}
            fill="#8884d8"
            dataKey="value"
            animationDuration={800}
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      {/* Product List */}
      <div className={`mt-4 pt-4 border-t ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}>
        <div className="space-y-2">
          {topProducts.map((product, index) => (
            <div key={product.family} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                ></div>
                <span className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  {product.family}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {product.contribution_percentage.toFixed(1)}%
                </span>
                {product.variance > 0 && (
                  <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                    +{product.variance.toFixed(0)}%
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className={`mt-4 p-3 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-gradient-to-br from-teal-50 to-cyan-50'}`}>
        <div className="flex items-center justify-between">
          <div>
            <p className={`text-xs font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Total Categories
            </p>
            <p className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {products.length}
            </p>
          </div>
          <div className="text-right">
            <p className={`text-xs font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Top 6 Contribution
            </p>
            <p className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {topProducts.reduce((sum, p) => sum + p.contribution_percentage, 0).toFixed(0)}%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPerformance;
