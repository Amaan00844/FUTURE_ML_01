import React, { useMemo } from 'react';
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { Activity, Info } from 'lucide-react';

const ForecastChart = ({ data, darkMode }) => {
  const chartData = useMemo(() => {
    return data.map((item) => ({
      date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      actual: item.actual_sales,
      forecast: item.forecast_sales,
      lowerBound: item.lower_bound,
      upperBound: item.upper_bound,
      isHistorical: item.actual_sales !== null,
    }));
  }, [data]);

  const todayIndex = useMemo(() => {
    return chartData.findIndex(d => !d.isHistorical);
  }, [chartData]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const isHistorical = payload[0]?.payload?.isHistorical;
      return (
        <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} border rounded-lg p-4 shadow-xl`}>
          <p className={`text-sm font-semibold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>{label}</p>
          {payload.map((entry, index) => {
            if (entry.name === 'lowerBound' || entry.name === 'upperBound') return null;
            return (
              <div key={index} className="flex items-center justify-between space-x-4 mb-1">
                <span className="text-xs font-medium" style={{ color: entry.color }}>
                  {entry.name === 'actual' ? 'Actual Sales' : 'Forecasted Sales'}
                </span>
                <span className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  ${entry.value?.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </span>
              </div>
            );
          })}
          {!isHistorical && payload[0]?.payload?.lowerBound && (
            <div className={`mt-2 pt-2 border-t ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}>
              <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Confidence Range: ${payload[0].payload.lowerBound.toLocaleString(undefined, { maximumFractionDigits: 0 })} - ${payload[0].payload.upperBound.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </p>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} border rounded-xl p-6 shadow-md transition-all`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-md">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Sales Forecast Timeline
            </h2>
            <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Historical performance vs predicted demand
            </p>
          </div>
        </div>
        
        <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-blue-50'}`}>
          <Info className={`w-4 h-4 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
          <span className={`text-xs font-medium ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
            Shaded area = confidence interval
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={400}>
        <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorConfidence" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10B981" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#10B981" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          
          <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#334155' : '#E2E8F0'} />
          
          <XAxis
            dataKey="date"
            tick={{ fill: darkMode ? '#94A3B8' : '#64748B', fontSize: 12 }}
            tickLine={{ stroke: darkMode ? '#475569' : '#CBD5E1' }}
          />
          
          <YAxis
            tick={{ fill: darkMode ? '#94A3B8' : '#64748B', fontSize: 12 }}
            tickLine={{ stroke: darkMode ? '#475569' : '#CBD5E1' }}
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
          />
          
          <Tooltip content={<CustomTooltip />} />
          
          <Legend
            wrapperStyle={{ paddingTop: '20px' }}
            iconType="line"
            formatter={(value) => (
              <span style={{ color: darkMode ? '#E2E8F0' : '#475569', fontSize: '14px', fontWeight: 500 }}>
                {value === 'actual' ? 'Actual Sales' : value === 'forecast' ? 'Forecasted Sales' : value}
              </span>
            )}
          />

          {todayIndex > 0 && (
            <ReferenceLine
              x={chartData[todayIndex]?.date}
              stroke={darkMode ? '#F59E0B' : '#D97706'}
              strokeDasharray="5 5"
              strokeWidth={2}
              label={{
                value: 'Today',
                position: 'top',
                fill: darkMode ? '#F59E0B' : '#D97706',
                fontSize: 12,
                fontWeight: 600,
              }}
            />
          )}

          {/* Confidence interval */}
          <Area
            type="monotone"
            dataKey="upperBound"
            stroke="none"
            fill="url(#colorConfidence)"
            fillOpacity={1}
            isAnimationActive={true}
          />
          <Area
            type="monotone"
            dataKey="lowerBound"
            stroke="none"
            fill="#fff"
            fillOpacity={darkMode ? 0.9 : 1}
            isAnimationActive={true}
          />

          {/* Actual sales line */}
          <Area
            type="monotone"
            dataKey="actual"
            stroke="#3B82F6"
            strokeWidth={3}
            fill="url(#colorActual)"
            dot={{ fill: '#3B82F6', r: 4 }}
            activeDot={{ r: 6, strokeWidth: 2, stroke: '#fff' }}
            isAnimationActive={true}
            animationDuration={1000}
          />

          {/* Forecast line */}
          <Area
            type="monotone"
            dataKey="forecast"
            stroke="#10B981"
            strokeWidth={3}
            strokeDasharray="8 4"
            fill="url(#colorForecast)"
            dot={false}
            activeDot={{ r: 6, strokeWidth: 2, stroke: '#fff' }}
            isAnimationActive={true}
            animationDuration={1000}
          />
        </AreaChart>
      </ResponsiveContainer>

      {/* Legend explanations */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className={`flex items-center space-x-2 p-3 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-blue-50'}`}>
          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
          <span className={`text-xs font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
            Historical actual sales data
          </span>
        </div>
        <div className={`flex items-center space-x-2 p-3 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-green-50'}`}>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className={`text-xs font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
            ML-powered forecast prediction
          </span>
        </div>
        <div className={`flex items-center space-x-2 p-3 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-green-50'}`}>
          <div className="w-8 h-3 rounded bg-green-500 opacity-30"></div>
          <span className={`text-xs font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
            Confidence interval (±15-20%)
          </span>
        </div>
      </div>
    </div>
  );
};

export default ForecastChart;
