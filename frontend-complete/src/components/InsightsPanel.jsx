import React from 'react';
import { AlertCircle, Info, AlertTriangle, Lightbulb, TrendingUp } from 'lucide-react';

const InsightsPanel = ({ insights, darkMode }) => {
  const getSeverityConfig = (severity) => {
    switch (severity) {
      case 'critical':
        return {
          bg: darkMode ? 'bg-red-900/20 border-red-700' : 'bg-red-50 border-red-200',
          icon: AlertCircle,
          iconColor: 'text-red-600',
          iconBg: 'bg-red-600',
          textColor: darkMode ? 'text-red-400' : 'text-red-700',
        };
      case 'warning':
        return {
          bg: darkMode ? 'bg-amber-900/20 border-amber-700' : 'bg-amber-50 border-amber-200',
          icon: AlertTriangle,
          iconColor: 'text-amber-600',
          iconBg: 'bg-amber-600',
          textColor: darkMode ? 'text-amber-400' : 'text-amber-700',
        };
      case 'info':
      default:
        return {
          bg: darkMode ? 'bg-blue-900/20 border-blue-700' : 'bg-blue-50 border-blue-200',
          icon: Info,
          iconColor: 'text-blue-600',
          iconBg: 'bg-blue-600',
          textColor: darkMode ? 'text-blue-400' : 'text-blue-700',
        };
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'demand':
        return TrendingUp;
      case 'promotion':
        return Lightbulb;
      case 'risk':
        return AlertCircle;
      default:
        return Info;
    }
  };

  return (
    <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} border rounded-xl p-6 shadow-md transition-all`}>
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center shadow-md">
          <Lightbulb className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            AI-Generated Insights
          </h2>
          <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Actionable recommendations from your data
          </p>
        </div>
      </div>

      <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
        {insights.map((insight) => {
          const config = getSeverityConfig(insight.severity);
          const Icon = config.icon;
          const CategoryIcon = getCategoryIcon(insight.category);

          return (
            <div
              key={insight.id}
              className={`${config.bg} border rounded-lg p-4 transition-all hover:shadow-md cursor-pointer group`}
            >
              <div className="flex items-start space-x-3">
                <div className={`w-8 h-8 ${config.iconBg} rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-110 transition-transform`}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {insight.title}
                    </h3>
                    <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-200 text-slate-700'}`}>
                      {insight.category}
                    </span>
                  </div>
                  
                  <p className={`text-sm mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    {insight.description}
                  </p>
                  
                  {insight.recommendation && (
                    <div className={`mt-2 pl-3 border-l-2 ${config.textColor} ${darkMode ? 'border-slate-600' : 'border-slate-300'}`}>
                      <p className={`text-xs font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                        💡 {insight.recommendation}
                      </p>
                    </div>
                  )}
                  
                  {/* Impact Score */}
                  <div className="mt-3 flex items-center space-x-2">
                    <span className={`text-xs font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      Impact:
                    </span>
                    <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden max-w-[100px]">
                      <div
                        className={`h-full ${config.iconBg} rounded-full transition-all duration-500`}
                        style={{ width: `${insight.impact_score * 100}%` }}
                      ></div>
                    </div>
                    <span className={`text-xs font-bold ${config.textColor}`}>
                      {(insight.impact_score * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Stats */}
      <div className={`mt-6 pt-4 border-t ${darkMode ? 'border-slate-700' : 'border-slate-200'} grid grid-cols-3 gap-3`}>
        <div className="text-center">
          <p className={`text-xs font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'} mb-1`}>Critical</p>
          <p className="text-2xl font-bold text-red-600">
            {insights.filter(i => i.severity === 'critical').length}
          </p>
        </div>
        <div className="text-center">
          <p className={`text-xs font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'} mb-1`}>Warning</p>
          <p className="text-2xl font-bold text-amber-600">
            {insights.filter(i => i.severity === 'warning').length}
          </p>
        </div>
        <div className="text-center">
          <p className={`text-xs font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'} mb-1`}>Info</p>
          <p className="text-2xl font-bold text-blue-600">
            {insights.filter(i => i.severity === 'info').length}
          </p>
        </div>
      </div>
    </div>
  );
};

export default InsightsPanel;
