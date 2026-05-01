# E-Commerce Sales & Customer Analytics Dashboard

![Project Status](https://img.shields.io/badge/Status-Production--Ready-success)
![Role](https://img.shields.io/badge/Role-Business%20Analyst-blue)
![Stack](https://img.shields.io/badge/Stack-SQL%20%7C%20Python%20%7C%20React-orange)

## 📊 Project Overview
A professional Business Intelligence (BI) project focused on analyzing e-commerce performance, customer behavior, and regional profitability. This project simulates a real-world analytics environment where raw sales data is transformed into actionable business insights.

## 📁 Project Structure
```bash
├── data/               # Cleaned dataset (CSV)
├── sql/                # Business analysis queries
├── dashboard/          # React + Vite BI Dashboard source code
├── docs/               # Business insights & recommendations
├── prepare_data.py     # Python script for feature engineering
└── README.md           # Project documentation
```

## 🛠️ Phases of Implementation

### 1. Data Transformation (Python)
- **Feature Engineering**: Created derived columns including `profit_margin`, `order_processing_days`, `discount_category`, and `sales_category`.
- **Cleaning**: Handled null values, removed duplicates, and standardized date formats.

### 2. Business Intelligence (SQL)
Developed a suite of queries to answer critical business questions:
- Monthly growth trends (MoM Analysis).
- Customer segmentation (RFM-lite approach).
- Regional profitability and shipping performance.
- Discount impact on net margins.

### 3. Interactive Dashboard (React)
- **Corporate UI**: Built with a sleek dark blue/white theme.
- **Dynamic KPIs**: Real-time calculation of Sales, Profit, and Margins.
- **Filtering**: Multi-dimensional drill-downs by Region, Segment, and Category.
- **Visualization**: Leveraged Recharts for high-performance data rendering.

## 💡 Key Business Recommendations
- **Strategic Discounting**: Limit discounts to 15% to preserve net margins.
- **Segment Focus**: Target the 'Corporate' segment for high-margin growth.
- **Logistics**: Improve furniture processing times to match office supplies.

## 🚀 How to Run
1. **Data Preparation**:
   ```bash
   python3 prepare_data.py
   ```
2. **Dashboard**:
   ```bash
   cd dashboard
   npm install
   npm run dev
   ```

---
**Author**: [Your Name]  
**Objective**: Business Analyst Internship Portfolio  
**Dataset**: Superstore E-Commerce (Cleaned)
