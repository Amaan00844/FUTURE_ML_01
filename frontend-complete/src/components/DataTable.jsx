import React, { useState, useMemo } from 'react';
import { Table, ChevronDown, ChevronUp, Search } from 'lucide-react';

const DataTable = ({ data, darkMode }) => {
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filter and sort data
  const processedData = useMemo(() => {
    let filtered = [...data];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.date.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });

    return filtered;
  }, [data, sortConfig, searchTerm]);

  // Pagination
  const totalPages = Math.ceil(processedData.length / itemsPerPage);
  const paginatedData = processedData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const SortIcon = ({ columnKey }) => {
    if (sortConfig.key !== columnKey) return null;
    return sortConfig.direction === 'asc' ? (
      <ChevronUp className="w-4 h-4" />
    ) : (
      <ChevronDown className="w-4 h-4" />
    );
  };

  const MiniSparkline = ({ values }) => {
    if (!values || values.length === 0) return <div className="w-16 h-8"></div>;
    
    const max = Math.max(...values);
    const min = Math.min(...values);
    const range = max - min || 1;
    
    return (
      <div className="w-16 h-8 flex items-end space-x-0.5">
        {values.map((value, index) => {
          const height = ((value - min) / range) * 100;
          return (
            <div
              key={index}
              className="flex-1 bg-teal-500 rounded-t-sm transition-all hover:bg-teal-600"
              style={{ height: `${height}%` }}
            ></div>
          );
        })}
      </div>
    );
  };

  return (
    <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} border rounded-xl p-6 shadow-md transition-all`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-600 rounded-lg flex items-center justify-center shadow-md">
            <Table className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Detailed Forecast Data
            </h2>
            <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              {processedData.length} records
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`} />
          <input
            type="text"
            placeholder="Search by date..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`pl-10 pr-4 py-2 rounded-lg ${darkMode ? 'bg-slate-700 text-white border-slate-600' : 'bg-slate-50 text-slate-900 border-slate-200'} border focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm`}
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className={`${darkMode ? 'bg-slate-700' : 'bg-slate-50'} border-b ${darkMode ? 'border-slate-600' : 'border-slate-200'}`}>
              <th
                onClick={() => handleSort('date')}
                className={`px-4 py-3 text-left text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} uppercase tracking-wider cursor-pointer hover:bg-opacity-80 transition-colors`}
              >
                <div className="flex items-center space-x-1">
                  <span>Date</span>
                  <SortIcon columnKey="date" />
                </div>
              </th>
              <th
                onClick={() => handleSort('actual_sales')}
                className={`px-4 py-3 text-right text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} uppercase tracking-wider cursor-pointer hover:bg-opacity-80 transition-colors`}
              >
                <div className="flex items-center justify-end space-x-1">
                  <span>Actual</span>
                  <SortIcon columnKey="actual_sales" />
                </div>
              </th>
              <th
                onClick={() => handleSort('forecast_sales')}
                className={`px-4 py-3 text-right text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} uppercase tracking-wider cursor-pointer hover:bg-opacity-80 transition-colors`}
              >
                <div className="flex items-center justify-end space-x-1">
                  <span>Forecast</span>
                  <SortIcon columnKey="forecast_sales" />
                </div>
              </th>
              <th className={`px-4 py-3 text-right text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} uppercase tracking-wider`}>
                Variance
              </th>
              <th className={`px-4 py-3 text-center text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} uppercase tracking-wider`}>
                Confidence
              </th>
              <th className={`px-4 py-3 text-center text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} uppercase tracking-wider`}>
                Trend
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {paginatedData.map((row, index) => {
              const variance = row.actual_sales
                ? ((row.actual_sales - row.forecast_sales) / row.forecast_sales) * 100
                : null;
              
              // Create mini sparkline data (simulate trend)
              const sparklineData = Array.from({ length: 7 }, (_, i) => 
                row.forecast_sales * (0.95 + Math.random() * 0.1)
              );

              return (
                <tr
                  key={index}
                  className={`${darkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-50'} transition-colors`}
                >
                  <td className={`px-4 py-3 text-sm font-medium ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {new Date(row.date).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </td>
                  <td className={`px-4 py-3 text-sm text-right ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    {row.actual_sales ? `$${row.actual_sales.toLocaleString(undefined, { maximumFractionDigits: 0 })}` : '-'}
                  </td>
                  <td className={`px-4 py-3 text-sm font-semibold text-right ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    ${row.forecast_sales.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </td>
                  <td className="px-4 py-3 text-sm text-right">
                    {variance !== null ? (
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        variance > 5 ? 'bg-green-100 text-green-700' :
                        variance < -5 ? 'bg-red-100 text-red-700' :
                        darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {variance > 0 ? '+' : ''}{variance.toFixed(1)}%
                      </span>
                    ) : (
                      <span className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>N/A</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-teal-500 to-teal-600 rounded-full"
                          style={{ width: `${row.confidence * 100}%` }}
                        ></div>
                      </div>
                      <span className={`text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                        {(row.confidence * 100).toFixed(0)}%
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-center">
                      <MiniSparkline values={sparklineData} />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className={`mt-6 flex items-center justify-between pt-4 border-t ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}>
        <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, processedData.length)} of {processedData.length} results
        </p>
        
        <div className="flex space-x-2">
          <button
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className={`px-3 py-1 rounded-lg text-sm font-medium ${
              currentPage === 1
                ? darkMode ? 'bg-slate-700 text-slate-500 cursor-not-allowed' : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : darkMode ? 'bg-slate-700 text-white hover:bg-slate-600' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            } transition-colors`}
          >
            Previous
          </button>
          
          <div className="flex space-x-1">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const page = i + 1;
              return (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 rounded-lg text-sm font-medium ${
                    currentPage === page
                      ? 'bg-teal-600 text-white'
                      : darkMode ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  } transition-colors`}
                >
                  {page}
                </button>
              );
            })}
          </div>
          
          <button
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className={`px-3 py-1 rounded-lg text-sm font-medium ${
              currentPage === totalPages
                ? darkMode ? 'bg-slate-700 text-slate-500 cursor-not-allowed' : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : darkMode ? 'bg-slate-700 text-white hover:bg-slate-600' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            } transition-colors`}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataTable;
