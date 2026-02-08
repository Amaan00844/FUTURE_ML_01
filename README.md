# 🛒 Sales Forecasting & Demand Analytics Platform

<div align="center">

![Python](https://img.shields.io/badge/Python-3.10+-blue?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-green?style=for-the-badge&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-18.2-blue?style=for-the-badge&logo=react&logoColor=white)
![LightGBM](https://img.shields.io/badge/LightGBM-ML-orange?style=for-the-badge)
![Docker](https://img.shields.io/badge/Docker-Ready-blue?style=for-the-badge&logo=docker&logoColor=white)

**Enterprise-grade sales forecasting system with AI-powered predictions and interactive analytics dashboard**

[Features](#-features) • [Demo](#-demo) • [Quick Start](#-quick-start) • [Architecture](#-architecture) • [API Documentation](#-api-documentation) • [Docker](#-docker-deployment)

</div>

---

## 📌 Overview

A full-stack machine learning application that predicts future sales using historical data, external factors (oil prices, holidays), and advanced time series techniques. The system provides:

- **Accurate Predictions**: LightGBM model with recursive forecasting
- **Business Insights**: AI-generated recommendations and risk alerts
- **What-If Analysis**: Interactive scenario modeling
- **Production Ready**: REST API + Modern React dashboard

---

## ✨ Features

### 🤖 Machine Learning

- **LightGBM Gradient Boosting** model with 31 engineered features
- **Recursive Forecasting** for multi-step predictions
- **Confidence Intervals** (±15-20% uncertainty bands)
- **Feature Importance** analysis

### 📊 Analytics Dashboard

- **Real-time KPIs**: Revenue forecasts, growth rates, confidence scores
- **Interactive Charts**: Timeline with historical vs predicted data
- **Store Performance**: Bar charts comparing locations
- **Product Mix**: Donut chart showing category contributions
- **Scenario Analysis**: What-if sliders for demand/promotion modeling

### ⚙️ Backend API

- **FastAPI** with automatic OpenAPI documentation
- **10+ REST endpoints** for forecasts, KPIs, insights
- **Scenario modeling** with custom parameters
- **CSV export** functionality

### 🎨 Modern UI

- **React 18** with functional components and hooks
- **Recharts** for beautiful data visualizations
- **TailwindCSS** for responsive, modern styling
- **Dark/Light mode** toggle

---

## 🖼️ Demo

### Dashboard Overview

![Dashboard](docs/screenshots/dashboard.png)

### Forecast Timeline

![Forecast Chart](docs/screenshots/forecast-chart.png)

### What-If Analysis

![Scenario Analysis](docs/screenshots/scenario-analysis.png)

> 📸 _Replace placeholder images with actual screenshots of your running application_

---

## 🚀 Quick Start

### Prerequisites

- Python 3.10+
- Node.js 18+
- npm or yarn

### Option 1: Manual Setup

**1. Clone the repository**

```bash
git clone https://github.com/yourusername/sales-forecasting.git
cd sales-forecasting
```

**2. Set up the backend**

```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/Mac

pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000
```

**3. Set up the frontend**

```bash
cd frontend-complete
npm install
npm run dev
```

**4. Access the application**

- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

### Option 2: Docker (Recommended)

```bash
docker-compose up --build
```

Then open http://localhost:5173

---

## 🏗️ Architecture

```
┌─────────────────┐     HTTP/JSON      ┌─────────────────┐
│                 │ ◄─────────────────► │                 │
│  React Frontend │                     │  FastAPI Backend│
│  (Port 5173)    │                     │  (Port 8000)    │
│                 │                     │                 │
└─────────────────┘                     └────────┬────────┘
                                                 │
                                                 ▼
                                        ┌─────────────────┐
                                        │                 │
                                        │  LightGBM Model │
                                        │  + Pipeline     │
                                        │                 │
                                        └─────────────────┘
```

### Project Structure

```
sales_forecasting/
├── backend/
│   ├── main.py                    # FastAPI application
│   ├── forecasting_pipeline.py    # ML inference pipeline
│   ├── train_model.py             # Model training script
│   ├── requirements.txt           # Python dependencies
│   ├── sales_forecast_model.txt   # Trained LightGBM model
│   ├── label_encoders.pkl         # Categorical encoders
│   ├── feature_columns.txt        # Feature list
│   ├── historical_sales_for_lags.csv
│   └── data/
│       ├── sales.csv              # Historical sales data
│       ├── stores.csv             # Store metadata
│       ├── oil.csv                # Oil price data
│       ├── holidays_events.csv    # Holiday calendar
│       └── transactions.csv       # Transaction counts
│
├── frontend-complete/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── pages/
│   │   │   └── Dashboard.jsx      # Main dashboard
│   │   └── components/
│   │       ├── KPICard.jsx        # KPI metric cards
│   │       ├── ForecastChart.jsx  # Main timeline chart
│   │       ├── StorePerformance.jsx
│   │       ├── ProductPerformance.jsx
│   │       ├── ScenarioControls.jsx
│   │       ├── InsightsPanel.jsx
│   │       └── DataTable.jsx
│   ├── package.json
│   └── vite.config.js
│
├── docker-compose.yml
├── Dockerfile.backend
├── Dockerfile.frontend
└── README.md
```

---

## 📡 API Documentation

### Base URL

```
http://localhost:8000/api
```

### Endpoints

| Method | Endpoint              | Description                                  |
| ------ | --------------------- | -------------------------------------------- |
| GET    | `/forecast`           | Get sales forecast with confidence intervals |
| GET    | `/kpis`               | Get key performance indicators               |
| GET    | `/stores`             | Get store-level performance                  |
| GET    | `/products`           | Get product family performance               |
| GET    | `/insights`           | Get AI-generated insights                    |
| POST   | `/scenario-analysis`  | Run what-if scenario                         |
| GET    | `/seasonality`        | Get seasonal patterns                        |
| GET    | `/feature-importance` | Get model feature rankings                   |
| GET    | `/model-info`         | Get model status and stats                   |
| GET    | `/export/forecast`    | Export data as CSV                           |

### Example Request

```bash
curl "http://localhost:8000/api/forecast?scenario=base&days=30"
```

### Example Response

```json
[
  {
    "date": "2026-01-28",
    "actual_sales": null,
    "forecast_sales": 52341.23,
    "lower_bound": 44490.04,
    "upper_bound": 60192.41,
    "confidence": 0.95
  }
]
```

---

## 🐳 Docker Deployment

### Build and Run

```bash
# Build and start all services
docker-compose up --build

# Run in background
docker-compose up -d

# Stop services
docker-compose down
```

### Services

| Service    | Port | Description        |
| ---------- | ---- | ------------------ |
| `backend`  | 8000 | FastAPI + ML model |
| `frontend` | 5173 | React dashboard    |

---

## 🧠 Model Details

### Features Used (31 total)

| Category          | Features                                                                    |
| ----------------- | --------------------------------------------------------------------------- |
| **Lag Features**  | `sales_lag_7`, `sales_lag_14`, `sales_lag_28`, `sales_rolling_mean_7/14/28` |
| **Time Features** | `year`, `month`, `day`, `dayofweek`, `quarter`, `is_weekend`, `is_payday`   |
| **Cyclical**      | `month_sin`, `month_cos`, `dow_sin`, `dow_cos`                              |
| **Store**         | `store_nbr`, `city_encoded`, `state_encoded`, `type_encoded`, `cluster`     |
| **External**      | `oil_price`, `national_holiday`, `transactions`, `onpromotion`              |

### Performance Metrics

| Metric | Validation Score          |
| ------ | ------------------------- |
| RMSE   | Check `model_metrics.csv` |
| MAE    | Check `model_metrics.csv` |
| R²     | Check `model_metrics.csv` |
| MAPE   | Check `model_metrics.csv` |

---

## 🛠️ Tech Stack

### Backend

- **Python 3.10+**
- **FastAPI** - Modern async web framework
- **LightGBM** - Gradient boosting ML
- **Pandas/NumPy** - Data processing
- **Uvicorn** - ASGI server

### Frontend

- **React 18** - UI framework
- **Vite** - Build tool
- **Recharts** - Charts library
- **TailwindCSS** - Styling
- **Lucide React** - Icons

### DevOps

- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

---

## 📈 Future Improvements

- [ ] JWT Authentication
- [ ] PostgreSQL database for storing forecasts
- [ ] pytest unit tests
- [ ] Jest frontend tests
- [ ] GitHub Actions CI/CD
- [ ] Cloud deployment (AWS/GCP/Azure)
- [ ] Real-time data streaming
- [ ] Email alerts for anomalies

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**Your Name**

- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

---

<div align="center">

⭐ **Star this repo if you find it useful!** ⭐

</div>
#   F U T U R E _ M L _ 0 1  
 