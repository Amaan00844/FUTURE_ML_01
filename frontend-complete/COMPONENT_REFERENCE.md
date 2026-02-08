# 📚 Component Quick Reference

## Import Statements

```jsx
import KPICard from '../components/KPICard';
import ForecastChart from '../components/ForecastChart';
import ScenarioControls from '../components/ScenarioControls';
import InsightsPanel from '../components/InsightsPanel';
import StorePerformance from '../components/StorePerformance';
import ProductPerformance from '../components/ProductPerformance';
import DataTable from '../components/DataTable';
```

## Component Usage Examples

### KPICard
```jsx
<KPICard
  title="Forecasted Revenue"
  value="$4,500,000"
  change={5.2}
  icon="dollar"
  trend="up"
  darkMode={false}
/>
```

**Icon Options**: `dollar`, `percent`, `growth`, `target`  
**Trend Options**: `up`, `down`, `stable`

### ForecastChart
```jsx
<ForecastChart 
  data={forecastData}
  darkMode={false}
/>
```

**Data Structure**:
```javascript
const forecastData = [
  {
    date: "2024-06-01",
    actual_sales: 52000,
    forecast_sales: 53500,
    lower_bound: 45475,
    upper_bound: 61525,
    confidence: 0.95,
    isHistorical: true
  }
];
```

### StorePerformance
```jsx
<StorePerformance 
  stores={storeData}
  darkMode={false}
/>
```

**Data Structure**:
```javascript
const storeData = [
  {
    store_nbr: 1,
    store_name: "Quito Central",
    city: "Quito",
    forecasted_sales: 1500000,
    actual_sales: 1450000,
    variance: -3.3,
    growth_rate: 8.5
  }
];
```

### ProductPerformance
```jsx
<ProductPerformance 
  products={productData}
  darkMode={false}
/>
```

**Data Structure**:
```javascript
const productData = [
  {
    family: "GROCERY I",
    forecasted_sales: 2500000,
    actual_sales: 2450000,
    variance: -2.0,
    contribution_percentage: 22.5
  }
];
```

### ScenarioControls
```jsx
<ScenarioControls
  onScenarioChange={handleScenarioChange}
  currentParams={scenarioParams}
  darkMode={false}
/>
```

**Current Params Structure**:
```javascript
const scenarioParams = {
  demandUplift: 0.1,        // -0.5 to 0.5
  promotionIntensity: 0.5,  // 0 to 1.0
  priceSensitivity: -0.1    // -0.3 to 0.3
};
```

**Callback Function**:
```javascript
const handleScenarioChange = (params) => {
  console.log('New params:', params);
  // Call API with new parameters
};
```

### InsightsPanel
```jsx
<InsightsPanel 
  insights={insightsData}
  darkMode={false}
/>
```

**Data Structure**:
```javascript
const insightsData = [
  {
    id: 1,
    severity: "warning",        // "critical", "warning", "info"
    title: "Demand Risk in Q4",
    description: "Store Cluster 3 showing 12% lower than expected demand",
    recommendation: "Adjust inventory and consider promotions",
    impact_score: 0.75,         // 0 to 1
    category: "risk"            // "demand", "promotion", "seasonality", "risk"
  }
];
```

### DataTable
```jsx
<DataTable 
  data={forecastData}
  darkMode={false}
/>
```

**Data Structure**: Same as ForecastChart

## Styling & Theming

### Tailwind Classes Used

**Card Styles**:
```jsx
className="bg-white border-slate-200 border rounded-xl p-6 shadow-md"
```

**Dark Mode**:
```jsx
className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}
```

**Gradient Backgrounds**:
```jsx
className="bg-gradient-to-br from-teal-600 to-teal-700"
```

**Hover Effects**:
```jsx
className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
```

## API Integration Pattern

```jsx
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  fetchData();
}, [scenario]);

const fetchData = async () => {
  setLoading(true);
  try {
    const response = await fetch(`${API_BASE}/forecast?scenario=${scenario}`);
    const data = await response.json();
    setData(data);
  } catch (error) {
    console.error('Error:', error);
  } finally {
    setLoading(false);
  }
};
```

## Common Patterns

### Loading State
```jsx
if (loading) {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="w-16 h-16 border-4 border-teal-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}
```

### Error Handling
```jsx
const [error, setError] = useState(null);

try {
  // API call
} catch (err) {
  setError(err.message);
}

{error && (
  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
    {error}
  </div>
)}
```

### Empty State
```jsx
{data.length === 0 && (
  <div className="text-center py-12">
    <p className="text-slate-500">No data available</p>
  </div>
)}
```

## Color Reference

### Status Colors
- Success: `text-green-600`, `bg-green-100`
- Warning: `text-amber-600`, `bg-amber-100`
- Error: `text-red-600`, `bg-red-100`
- Info: `text-blue-600`, `bg-blue-100`

### Chart Colors
- Actual: `#3B82F6` (Blue)
- Forecast: `#10B981` (Green)
- Confidence: `rgba(16, 185, 129, 0.1)`

### Gradient Options
```javascript
'from-emerald-500 to-teal-600'    // KPI Dollar
'from-blue-500 to-indigo-600'     // KPI Percent
'from-amber-500 to-orange-600'    // KPI Growth
'from-purple-500 to-pink-600'     // KPI Target
```

## Responsive Breakpoints

```javascript
// Mobile
className="grid grid-cols-1"

// Tablet
className="md:grid-cols-2"

// Desktop
className="lg:grid-cols-4"

// Full example
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
```

## Icon Usage

```jsx
import { TrendingUp, Download, Moon, Sun, AlertCircle } from 'lucide-react';

<TrendingUp className="w-5 h-5 text-green-600" />
<Download className="w-4 h-4" />
<Moon className="w-5 h-5" />
```

## State Management Pattern

```jsx
// Dashboard.jsx
const [scenario, setScenario] = useState('base');
const [darkMode, setDarkMode] = useState(false);
const [forecastData, setForecastData] = useState([]);
const [kpiData, setKpiData] = useState(null);
const [insights, setInsights] = useState([]);
const [stores, setStores] = useState([]);
const [products, setProducts] = useState([]);
```

## Memoization for Performance

```jsx
import { useMemo } from 'react';

const processedData = useMemo(() => {
  return data.map(item => ({
    ...item,
    processed: someExpensiveCalculation(item)
  }));
}, [data]);
```

## Event Handlers

```jsx
// Scenario change
const handleScenarioChange = (params) => {
  setScenarioParams(params);
  // Call API
};

// Export
const handleExport = async () => {
  const response = await fetch(`${API_BASE}/export/forecast`);
  const data = await response.json();
  // Download CSV
};

// Dark mode toggle
const toggleDarkMode = () => {
  setDarkMode(!darkMode);
  // Optionally save to localStorage
  localStorage.setItem('darkMode', !darkMode);
};
```

## Best Practices

1. **Always pass darkMode** to components that support it
2. **Use loading states** for async operations
3. **Handle errors gracefully** with user-friendly messages
4. **Validate data** before passing to components
5. **Use TypeScript** for larger projects (optional)
6. **Keep components small** and focused
7. **Extract repeated logic** into custom hooks
8. **Test responsiveness** on multiple devices

## Common Issues & Solutions

### Issue: Chart not updating
**Solution**: Ensure data reference changes
```jsx
setData([...newData]); // Create new array reference
```

### Issue: Slow rendering
**Solution**: Use React.memo
```jsx
export default React.memo(KPICard);
```

### Issue: Dark mode not persisting
**Solution**: Use localStorage
```jsx
useEffect(() => {
  const saved = localStorage.getItem('darkMode');
  if (saved) setDarkMode(JSON.parse(saved));
}, []);
```

---

**Quick tip**: Keep this reference open while developing!
