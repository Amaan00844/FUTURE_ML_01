# 📊 Sales Forecasting Dashboard - Frontend

Modern, enterprise-grade React dashboard for sales forecasting with beautiful UI and interactive charts.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- Backend API running on `http://localhost:8000`

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Dashboard will open at `http://localhost:3000`

## 📁 Project Structure

```
src/
├── components/           # React Components
│   ├── KPICard.jsx              # Metric display cards
│   ├── ForecastChart.jsx        # Main time-series chart
│   ├── ScenarioControls.jsx     # What-if analysis sliders
│   ├── InsightsPanel.jsx        # AI insights panel
│   ├── StorePerformance.jsx     # Store analytics bar chart
│   ├── ProductPerformance.jsx   # Product mix donut chart
│   └── DataTable.jsx            # Detailed data grid
│
├── pages/
│   └── Dashboard.jsx     # Main dashboard page
│
├── App.jsx               # Root component
├── App.css               # Global styles
├── main.jsx              # Entry point
└── index.css             # Tailwind imports
```

## 🎨 Components Overview

### 1. **KPICard** (`components/KPICard.jsx`)
Display key metrics with trend indicators

**Props:**
- `title` - Card title
- `value` - Main metric value
- `change` - Percentage change
- `icon` - Icon type (dollar, percent, growth, target)
- `trend` - Trend direction (up, down, stable)
- `darkMode` - Dark mode flag

**Usage:**
```jsx
<KPICard
  title="Forecasted Revenue"
  value="$4.5M"
  change={5.2}
  icon="dollar"
  trend="up"
  darkMode={false}
/>
```

### 2. **ForecastChart** (`components/ForecastChart.jsx`)
Interactive time-series chart with actual vs forecast

**Features:**
- Dual-line visualization (actual/forecast)
- Confidence interval shading
- Interactive tooltips
- "Today" reference line
- Responsive design

**Props:**
- `data` - Array of forecast data points
- `darkMode` - Theme toggle

**Data Format:**
```javascript
{
  date: "2024-06-01",
  actual_sales: 52000,
  forecast_sales: 53500,
  lower_bound: 45475,
  upper_bound: 61525,
  confidence: 0.95
}
```

### 3. **StorePerformance** (`components/StorePerformance.jsx`)
Bar chart showing store-level performance

**Features:**
- Top 8 stores visualization
- Color-coded by variance
- Top 3 performers list
- Interactive tooltips

### 4. **ProductPerformance** (`components/ProductPerformance.jsx`)
Donut chart for product mix analysis

**Features:**
- Top 6 product families
- Contribution percentages
- Color-coded segments
- Summary statistics

### 5. **ScenarioControls** (`components/ScenarioControls.jsx`)
What-if analysis controls

**Features:**
- 3 adjustable sliders:
  - Demand uplift (-50% to +50%)
  - Promotion intensity (0% to 100%)
  - Price sensitivity (-30% to +30%)
- Real-time impact calculation
- Reset functionality

### 6. **InsightsPanel** (`components/InsightsPanel.jsx`)
AI-generated business insights

**Features:**
- Color-coded alerts:
  - 🔴 Critical (red)
  - 🟡 Warning (amber)
  - 🔵 Info (blue)
- Impact score bars
- Recommendations
- Summary statistics

### 7. **DataTable** (`components/DataTable.jsx`)
Comprehensive data grid

**Features:**
- Search functionality
- Sortable columns
- Pagination (10 items/page)
- Inline sparklines
- Confidence indicators
- Variance highlighting

## 🎨 Styling & Theming

### Color Palette
```css
Primary: #0D7377 (Teal)
Secondary: #F59E0B (Amber)
Success: #10B981 (Green)
Warning: #F59E0B (Orange)
Danger: #EF4444 (Red)
Info: #3B82F6 (Blue)
```

### Typography
- **Headings**: Archivo (Google Fonts)
- **Body**: Archivo
- **Code/Data**: JetBrains Mono

### Customization

Update theme in `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        600: '#0d7377', // Your primary color
      },
    },
  },
}
```

## 🌐 API Integration

### API Base URL
Update in `src/pages/Dashboard.jsx`:
```javascript
const API_BASE = 'http://localhost:8000/api';
```

### API Endpoints Used
- `GET /api/forecast` - Forecast data
- `GET /api/kpis` - KPI metrics
- `GET /api/insights` - AI insights
- `GET /api/stores` - Store performance
- `GET /api/products` - Product analytics
- `POST /api/scenario-analysis` - What-if analysis
- `GET /api/export/forecast` - CSV export

## 🌓 Dark Mode

Toggle dark mode using moon/sun icon in header.

**Implementation:**
```jsx
const [darkMode, setDarkMode] = useState(false);
```

All components receive `darkMode` prop and adjust styling accordingly.

## 📱 Responsive Design

### Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Grid Layouts
- KPI Cards: 1 col (mobile) → 2 cols (tablet) → 4 cols (desktop)
- Charts: 1 col (mobile) → 2 cols (desktop)
- Table: Horizontal scroll on mobile

## ⚡ Performance

### Optimizations Applied
- ✅ React.memo for expensive components
- ✅ useMemo for calculations
- ✅ Debounced search (300ms)
- ✅ Lazy chart rendering
- ✅ Virtual scrolling in table

### Build Optimization
```bash
npm run build
```

Output in `dist/` folder:
- Minified JavaScript
- Optimized CSS
- Tree-shaken dependencies
- Gzipped assets

## 🧪 Testing Locally

### Manual Testing Checklist
- [ ] KPI cards display correctly
- [ ] Chart renders with proper axes
- [ ] Scenario sliders update values
- [ ] Insights panel shows alerts
- [ ] Store/product charts load
- [ ] Data table sorts and paginates
- [ ] Dark mode toggles
- [ ] Export button works
- [ ] Responsive on mobile

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
1. Connect GitHub repo
2. Build command: `npm run build`
3. Publish directory: `dist`

### Deploy to AWS S3
```bash
aws s3 sync dist/ s3://your-bucket-name
```

## 🔧 Configuration

### Environment Variables
Create `.env` file:
```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_APP_TITLE=Sales Forecasting Dashboard
```

Access in code:
```javascript
const API_BASE = import.meta.env.VITE_API_BASE_URL;
```

## 🐛 Troubleshooting

### Chart not rendering
- **Issue**: Chart appears blank
- **Fix**: Check data format matches expected structure
- **Check**: Ensure Recharts is installed

### API connection failed
- **Issue**: "Failed to fetch" errors
- **Fix**: Verify backend is running on port 8000
- **Check**: CORS is enabled in backend

### Dark mode not working
- **Issue**: Theme not changing
- **Fix**: Check `darkMode` prop is passed to all components

### Build errors
- **Issue**: Vite build fails
- **Fix**: Clear `node_modules` and reinstall
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📦 Dependencies

### Core
- `react` ^18.2.0 - UI library
- `react-dom` ^18.2.0 - React renderer

### UI & Charts
- `recharts` ^2.10.3 - Charting library
- `lucide-react` ^0.294.0 - Icons

### Build Tools
- `vite` ^5.0.8 - Build tool
- `@vitejs/plugin-react` ^4.2.1 - React plugin

### Styling
- `tailwindcss` ^3.4.0 - Utility CSS
- `postcss` ^8.4.32 - CSS processing
- `autoprefixer` ^10.4.16 - CSS prefixing

## 🎯 Features Implemented

### ✅ Complete
- [x] 4 KPI metric cards
- [x] Interactive forecast chart
- [x] Store performance bar chart
- [x] Product mix donut chart
- [x] What-if analysis controls
- [x] AI insights panel
- [x] Searchable data table
- [x] Dark mode support
- [x] Responsive design
- [x] Export functionality

### 🚧 Future Enhancements
- [ ] Real-time data updates (WebSocket)
- [ ] Advanced filtering
- [ ] Custom date range picker
- [ ] Chart export as image
- [ ] PDF report generation
- [ ] User preferences storage
- [ ] Multi-language support

## 📝 Code Quality

### Linting (Optional)
```bash
npm install -D eslint
npx eslint src/
```

### Formatting (Optional)
```bash
npm install -D prettier
npx prettier --write src/
```

## 🤝 Contributing

### Adding New Components
1. Create file in `src/components/`
2. Follow existing naming convention
3. Add prop validation
4. Document usage in this README

### Modifying Existing Components
1. Test changes thoroughly
2. Update prop documentation
3. Ensure dark mode compatibility
4. Verify responsiveness

## 📄 License

MIT License - See LICENSE file for details

## 🙏 Acknowledgments

- Design inspired by modern analytics platforms
- Charts powered by Recharts
- Icons by Lucide React
- Built with React + Vite + Tailwind CSS

---

**Last Updated**: 2026-01-27  
**Version**: 2.0.0  
**Status**: Production Ready ✅
