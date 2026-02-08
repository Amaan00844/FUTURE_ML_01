import React, { useState, useEffect, useMemo } from 'react';
import KPICard from '../components/KPICard';
import ForecastChart from '../components/ForecastChart';
import ScenarioControls from '../components/ScenarioControls';
import InsightsPanel from '../components/InsightsPanel';
import DataTable from '../components/DataTable';
import StorePerformance from '../components/StorePerformance';
import ProductPerformance from '../components/ProductPerformance';
import { TrendingUp, Calendar, Filter, Download, Moon, Sun } from 'lucide-react';

const Dashboard = () => {
  const [scenario, setScenario] = useState('base');
  const [timeRange, setTimeRange] = useState('quarter');
  const [forecastData, setForecastData] = useState([]);
  const [kpiData, setKpiData] = useState(null);
  const [insights, setInsights] = useState([]);
  const [stores, setStores] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [scenarioParams, setScenarioParams] = useState({
    demandUplift: 0,
    promotionIntensity: 0,
    priceSensitivity: 0
  });

  const API_BASE = 'http://localhost:8000/api';

  // Fetch all data
  useEffect(() => {
    fetchData();
  }, [scenario]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [forecastRes, kpiRes, insightsRes, storesRes, productsRes] = await Promise.all([
        fetch(`${API_BASE}/forecast?scenario=${scenario}&days=90`),
        fetch(`${API_BASE}/kpis?scenario=${scenario}`),
        fetch(`${API_BASE}/insights`),
        fetch(`${API_BASE}/stores`),
        fetch(`${API_BASE}/products`)
      ]);

      const [forecast, kpi, insightsData, storesData, productsData] = await Promise.all([
        forecastRes.json(),
        kpiRes.json(),
        insightsRes.json(),
        storesRes.json(),
        productsRes.json()
      ]);

      setForecastData(forecast);
      setKpiData(kpi);
      setInsights(insightsData);
      setStores(storesData);
      setProducts(productsData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleScenarioChange = async (params) => {
    setScenarioParams(params);
    try {
      const response = await fetch(
        `${API_BASE}/scenario-analysis?demand_uplift=${params.demandUplift}&promotion_intensity=${params.promotionIntensity}&price_sensitivity=${params.priceSensitivity}`,
        { method: 'POST' }
      );
      const data = await response.json();
      console.log('Scenario analysis:', data);
    } catch (error) {
      console.error('Error in scenario analysis:', error);
    }
  };

  const handleExport = async () => {
    try {
      const response = await fetch(`${API_BASE}/export/forecast?scenario=${scenario}`);
      const data = await response.json();
      const blob = new Blob([data.csv], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `sales_forecast_${scenario}_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
    } catch (error) {
      console.error('Error exporting data:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 text-lg font-medium">Loading analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-900' : 'bg-gradient-to-br from-slate-50 via-teal-50/20 to-slate-100'} transition-colors duration-300`}>
      {/* Header */}
      <header className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} border-b backdrop-blur-sm sticky top-0 z-50 transition-colors`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-600 to-teal-700 rounded-lg flex items-center justify-center shadow-lg">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Sales Forecasting & Demand Analytics
                </h1>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  AI-powered insights for strategic decision making
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              {/* Theme Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg ${darkMode ? 'bg-slate-700 text-yellow-400' : 'bg-slate-100 text-slate-600'} hover:bg-opacity-80 transition-all`}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Scenario Selector */}
              <select
                value={scenario}
                onChange={(e) => setScenario(e.target.value)}
                className={`px-4 py-2 rounded-lg font-medium ${darkMode ? 'bg-slate-700 text-white border-slate-600' : 'bg-white text-slate-700 border-slate-200'} border focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all`}
              >
                <option value="base">Base Scenario</option>
                <option value="optimistic">Optimistic</option>
                <option value="pessimistic">Pessimistic</option>
              </select>

              {/* Time Range Selector */}
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className={`px-4 py-2 rounded-lg font-medium ${darkMode ? 'bg-slate-700 text-white border-slate-600' : 'bg-white text-slate-700 border-slate-200'} border focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all`}
              >
                <option value="month">Month</option>
                <option value="quarter">Quarter</option>
                <option value="year">Year</option>
              </select>

              {/* Export Button */}
              <button
                onClick={handleExport}
                className="px-4 py-2 bg-gradient-to-r from-teal-600 to-teal-700 text-white rounded-lg font-medium hover:from-teal-700 hover:to-teal-800 transition-all shadow-md hover:shadow-lg flex items-center space-x-2"
              >
                <Download className="w-4 h-4" />
                <span>Export</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* KPI Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KPICard
            title="Forecasted Revenue"
            value={`$${(kpiData?.total_forecasted_revenue || 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
            change={kpiData?.sales_growth_mom || 0}
            icon="dollar"
            trend={kpiData?.trend_direction || 'stable'}
            darkMode={darkMode}
          />
          <KPICard
            title="Forecast Variance"
            value={`${(kpiData?.variance_percentage || 0).toFixed(1)}%`}
            change={Math.abs(kpiData?.variance_percentage || 0)}
            icon="percent"
            trend={kpiData?.variance_percentage > 0 ? 'up' : 'down'}
            darkMode={darkMode}
          />
          <KPICard
            title="MoM Growth"
            value={`${(kpiData?.sales_growth_mom || 0).toFixed(1)}%`}
            change={kpiData?.sales_growth_mom || 0}
            icon="growth"
            trend={kpiData?.sales_growth_mom > 0 ? 'up' : 'down'}
            darkMode={darkMode}
          />
          <KPICard
            title="Forecast Confidence"
            value={`${((kpiData?.forecast_confidence || 0) * 100).toFixed(0)}%`}
            change={kpiData?.forecast_confidence || 0}
            icon="target"
            trend="stable"
            darkMode={darkMode}
          />
        </div>

        {/* Main Forecast Chart */}
        <div className="mb-8">
          <ForecastChart data={forecastData} darkMode={darkMode} />
        </div>

        {/* Secondary Insights Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <StorePerformance stores={stores} darkMode={darkMode} />
          <ProductPerformance products={products} darkMode={darkMode} />
        </div>

        {/* Scenario Analysis & Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-1">
            <ScenarioControls
              onScenarioChange={handleScenarioChange}
              currentParams={scenarioParams}
              darkMode={darkMode}
            />
          </div>
          <div className="lg:col-span-2">
            <InsightsPanel insights={insights} darkMode={darkMode} />
          </div>
        </div>

        {/* Data Table */}
        <DataTable data={forecastData} darkMode={darkMode} />
      </main>

      {/* Footer */}
      <footer className={`${darkMode ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-white border-slate-200 text-slate-600'} border-t mt-12 py-6 transition-colors`}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm">
            Sales Forecasting Dashboard v1.0 • Powered by LightGBM & FastAPI • Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
