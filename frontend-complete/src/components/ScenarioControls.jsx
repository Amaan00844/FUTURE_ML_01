import React, { useState } from 'react';
import { Sliders, RefreshCw } from 'lucide-react';

const ScenarioControls = ({ onScenarioChange, currentParams, darkMode }) => {
  const [demandUplift, setDemandUplift] = useState(currentParams.demandUplift);
  const [promotionIntensity, setPromotionIntensity] = useState(currentParams.promotionIntensity);
  const [priceSensitivity, setPriceSensitivity] = useState(currentParams.priceSensitivity);

  const handleApply = () => {
    onScenarioChange({
      demandUplift,
      promotionIntensity,
      priceSensitivity,
    });
  };

  const handleReset = () => {
    setDemandUplift(0);
    setPromotionIntensity(0);
    setPriceSensitivity(0);
    onScenarioChange({
      demandUplift: 0,
      promotionIntensity: 0,
      priceSensitivity: 0,
    });
  };

  return (
    <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} border rounded-xl p-6 shadow-md transition-all`}>
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center shadow-md">
          <Sliders className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            What-If Analysis
          </h2>
          <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Adjust parameters to see impact
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Demand Uplift */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              Demand Uplift
            </label>
            <span className={`text-sm font-bold px-2 py-1 rounded ${
              demandUplift > 0 ? 'bg-green-100 text-green-700' :
              demandUplift < 0 ? 'bg-red-100 text-red-700' :
              darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'
            }`}>
              {demandUplift > 0 ? '+' : ''}{(demandUplift * 100).toFixed(0)}%
            </span>
          </div>
          <input
            type="range"
            min="-0.5"
            max="0.5"
            step="0.05"
            value={demandUplift}
            onChange={(e) => setDemandUplift(parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
          />
          <div className="flex justify-between mt-1">
            <span className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>-50%</span>
            <span className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>+50%</span>
          </div>
        </div>

        {/* Promotion Intensity */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              Promotion Intensity
            </label>
            <span className={`text-sm font-bold px-2 py-1 rounded ${
              promotionIntensity > 0.5 ? 'bg-amber-100 text-amber-700' :
              darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'
            }`}>
              {(promotionIntensity * 100).toFixed(0)}%
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={promotionIntensity}
            onChange={(e) => setPromotionIntensity(parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
          />
          <div className="flex justify-between mt-1">
            <span className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>None</span>
            <span className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>Maximum</span>
          </div>
        </div>

        {/* Price Sensitivity */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              Price Sensitivity
            </label>
            <span className={`text-sm font-bold px-2 py-1 rounded ${
              priceSensitivity !== 0 ? 'bg-blue-100 text-blue-700' :
              darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'
            }`}>
              {priceSensitivity > 0 ? '+' : ''}{(priceSensitivity * 100).toFixed(0)}%
            </span>
          </div>
          <input
            type="range"
            min="-0.3"
            max="0.3"
            step="0.05"
            value={priceSensitivity}
            onChange={(e) => setPriceSensitivity(parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <div className="flex justify-between mt-1">
            <span className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>-30%</span>
            <span className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>+30%</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex space-x-3">
        <button
          onClick={handleApply}
          className="flex-1 px-4 py-2 bg-gradient-to-r from-teal-600 to-teal-700 text-white rounded-lg font-medium hover:from-teal-700 hover:to-teal-800 transition-all shadow-md hover:shadow-lg"
        >
          Apply Changes
        </button>
        <button
          onClick={handleReset}
          className={`px-4 py-2 ${darkMode ? 'bg-slate-700 text-white' : 'bg-slate-100 text-slate-700'} rounded-lg font-medium hover:bg-opacity-80 transition-all flex items-center space-x-2`}
        >
          <RefreshCw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>

      {/* Impact Preview */}
      <div className={`mt-6 p-4 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-gradient-to-br from-slate-50 to-slate-100'}`}>
        <p className={`text-xs font-medium mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          Estimated Impact
        </p>
        <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          {((1 + demandUplift) * (1 + promotionIntensity * 0.15) * (1 - Math.abs(priceSensitivity) * 0.1) - 1) * 100 > 0 ? '+' : ''}
          {(((1 + demandUplift) * (1 + promotionIntensity * 0.15) * (1 - Math.abs(priceSensitivity) * 0.1) - 1) * 100).toFixed(1)}%
        </p>
        <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-600'} mt-1`}>
          vs baseline scenario
        </p>
      </div>
    </div>
  );
};

export default ScenarioControls;
