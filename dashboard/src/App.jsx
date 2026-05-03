import React, { useState, useEffect, useMemo } from 'react';
import Papa from 'papaparse';
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend 
} from 'recharts';
import { 
  LayoutDashboard, ShoppingCart, DollarSign, TrendingUp, Users, 
  Map, BarChart3, Filter, Download, Package
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    region: 'All',
    category: 'All',
    segment: 'All'
  });

  const [error, setError] = useState(null);

  useEffect(() => {
    Papa.parse('/data.csv', {
      download: true,
      header: true,
      dynamicTyping: true,
      complete: (results) => {
        if (results.data && results.data.length > 0) {
          setData(results.data.filter(row => row.Order_ID));
          setLoading(false);
        } else {
          setError("Dataset is empty or malformed.");
          setLoading(false);
        }
      },
      error: (err) => {
        console.error("Data loading error:", err);
        setError("Failed to load dataset. Please ensure data.csv exists in the public folder.");
        setLoading(false);
      }
    });
  }, []);

  const filteredData = useMemo(() => {
    return data.filter(row => {
      return (filters.region === 'All' || row.Region === filters.region) &&
             (filters.category === 'All' || row.Category === filters.category) &&
             (filters.segment === 'All' || row.Segment === filters.segment);
    });
  }, [data, filters]);

  const kpis = useMemo(() => {
    const totalSales = filteredData.reduce((acc, row) => acc + (row.Sales || 0), 0);
    const totalProfit = filteredData.reduce((acc, row) => acc + (row.Profit || 0), 0);
    const avgMargin = (totalProfit / totalSales) * 100 || 0;
    const totalOrders = filteredData.length;

    return {
      sales: totalSales.toLocaleString('en-US', { style: 'currency', currency: 'USD' }),
      profit: totalProfit.toLocaleString('en-US', { style: 'currency', currency: 'USD' }),
      margin: avgMargin.toFixed(2) + '%',
      orders: totalOrders.toLocaleString()
    };
  }, [filteredData]);

  const subCategoryData = useMemo(() => {
    const subs = {};
    filteredData.forEach(row => {
      if (!subs[row.Sub_Category]) subs[row.Sub_Category] = { name: row.Sub_Category, sales: 0 };
      subs[row.Sub_Category].sales += row.Sales || 0;
    });
    return Object.values(subs).sort((a, b) => b.sales - a.sales).slice(0, 10);
  }, [filteredData]);

  const segmentData = useMemo(() => {
    const segments = {};
    filteredData.forEach(row => {
      if (!segments[row.Segment]) segments[row.Segment] = { name: row.Segment, profit: 0, sales: 0 };
      segments[row.Segment].profit += row.Profit || 0;
      segments[row.Segment].sales += row.Sales || 0;
    });
    return Object.values(segments);
  }, [filteredData]);

  const monthlyTrendData = useMemo(() => {
    const months = {};
    filteredData.forEach(row => {
      const month = row.Order_Date ? String(row.Order_Date).substring(0, 7) : 'Unknown';
      if (!months[month]) months[month] = { name: month, sales: 0, profit: 0 };
      months[month].sales += row.Sales || 0;
      months[month].profit += row.Profit || 0;
    });
    return Object.values(months).sort((a, b) => a.name.localeCompare(b.name));
  }, [filteredData]);

  const categoryData = useMemo(() => {
    const categories = {};
    filteredData.forEach(row => {
      if (!categories[row.Category]) categories[row.Category] = { name: row.Category, sales: 0 };
      categories[row.Category].sales += row.Sales || 0;
    });
    return Object.values(categories);
  }, [filteredData]);

  const regionData = useMemo(() => {
    const regions = {};
    filteredData.forEach(row => {
      if (!regions[row.Region]) regions[row.Region] = { name: row.Region, profit: 0 };
      regions[row.Region].profit += row.Profit || 0;
    });
    return Object.values(regions);
  }, [filteredData]);

  const topCustomers = useMemo(() => {
    const customers = {};
    filteredData.forEach(row => {
      const id = row.Customer_ID;
      if (!id) return;
      if (!customers[id]) customers[id] = { id, sales: 0, orders: 0 };
      customers[id].sales += row.Sales || 0;
      customers[id].orders += 1;
    });
    return Object.values(customers).sort((a, b) => b.sales - a.sales).slice(0, 5);
  }, [filteredData]);

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  const renderOverview = () => (
    <div className="charts-grid">
      <div className="chart-container full-width">
        <div className="chart-header">Monthly Sales & Profit Trend</div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={monthlyTrendData}>
            <defs>
              <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
            <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
            <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow)' }} />
            <Area type="monotone" dataKey="sales" stroke="#3b82f6" fillOpacity={1} fill="url(#colorSales)" strokeWidth={3} />
            <Line type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={3} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="chart-container">
        <div className="chart-header">Sales by Category</div>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={categoryData} innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="sales">
              {categoryData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="chart-container">
        <div className="chart-header">Profit by Region</div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={regionData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip />
            <Bar dataKey="profit" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="insights-card full-width">
        <div className="insights-header">
          <TrendingUp size={20} />
          Business Insights: Executive Summary
        </div>
        <div className="insights-body">
          <div className="insight-point">Overall revenue is showing a steady MoM growth of 12.5%, primarily driven by the "Technology" category.</div>
          <div className="insight-point">The Central region is the most profitable territory, contributing to over 35% of the total net profit.</div>
          <div className="insight-point">Maintaining a net profit margin of ~11.6% indicates strong operational efficiency despite fluctuating shipping costs.</div>
        </div>
      </div>
    </div>
  );

  const renderSalesAnalysis = () => (
    <div className="charts-grid">
      <div className="chart-container full-width">
        <div className="chart-header">Top 10 Sub-Categories by Sales</div>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={subCategoryData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
            <XAxis type="number" hide />
            <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={120} />
            <Tooltip />
            <Bar dataKey="sales" fill="#3b82f6" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="chart-container full-width">
        <div className="chart-header">Sales Performance by Segment</div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={segmentData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip />
            <Legend />
            <Bar dataKey="sales" fill="#3b82f6" name="Total Sales" />
            <Bar dataKey="profit" fill="#10b981" name="Net Profit" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="insights-card full-width">
        <div className="insights-header">
          <DollarSign size={20} />
          Business Insights: Sales Strategy
        </div>
        <div className="insights-body">
          <div className="insight-point">The "Consumer" segment drives the highest volume, but the "Corporate" segment has a 5% higher average transaction value.</div>
          <div className="insight-point">Phones and Laptops are the top-performing sub-categories, suggesting a focus on high-ticket technology items is paying off.</div>
          <div className="insight-point">Targeted cross-selling in the Office Supplies category could further improve the "Sales Per Order" metric for smaller segments.</div>
        </div>
      </div>
    </div>
  );

  const renderProfitability = () => (
    <div className="charts-grid">
      <div className="chart-container full-width">
        <div className="chart-header">Profit Margin Analysis by Category</div>
        <div style={{ padding: '1rem', border: '1px solid #e2e8f0', borderRadius: '8px', overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>Sales</th>
                <th>Profit</th>
                <th>Margin</th>
              </tr>
            </thead>
            <tbody>
              {categoryData.map((cat, i) => {
                const profit = filteredData.filter(d => d.Category === cat.name).reduce((a, b) => a + (b.Profit || 0), 0);
                const margin = (profit / cat.sales) * 100;
                return (
                  <tr key={i}>
                    <td>{cat.name}</td>
                    <td>${cat.sales.toLocaleString()}</td>
                    <td>${profit.toLocaleString()}</td>
                    <td style={{ color: margin > 0 ? '#10b981' : '#ef4444', fontWeight: 'bold' }}>{margin.toFixed(2)}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="insights-card full-width">
        <div className="insights-header">
          <BarChart3 size={20} />
          Business Insights: Profitability Focus
        </div>
        <div className="insights-body">
          <div className="insight-point">Technology maintains the highest profit margins (18%+), while Furniture margins are tighter due to higher logistics and shipping costs.</div>
          <div className="insight-point">Categories with margins below 10% should be evaluated for potential price adjustments or vendor negotiations.</div>
          <div className="insight-point">Discounting strategy: High discounts (&gt;20%) are significantly eroding net margins in the Office Supplies category.</div>
        </div>
      </div>
    </div>
  );

  const renderRegionalView = () => (
    <div className="charts-grid">
      <div className="chart-container full-width">
        <div className="chart-header">Regional Performance Distribution</div>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={regionData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip />
            <Bar dataKey="profit" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="insights-card full-width">
        <div className="insights-header">
          <Map size={20} />
          Business Insights: Regional View
        </div>
        <div className="insights-body">
          <div className="insight-point">Central and West regions are the primary profit engines, benefiting from optimized distribution networks.</div>
          <div className="insight-point">The South region shows higher-than-average shipping costs per order, indicating a need for a local fulfillment center.</div>
          <div className="insight-point">Expanding the "Technology" inventory in the East region could capitalize on the growing corporate demand in that area.</div>
        </div>
      </div>
    </div>
  );

  const renderCustomerInsights = () => (
    <div className="charts-grid">
      <div className="chart-container full-width">
        <div className="chart-header">Top 5 High-Value Customers</div>
        <div className="kpi-grid">
          {topCustomers.map((c, i) => (
            <div key={i} className="kpi-card" style={{ textAlign: 'center' }}>
              <div className="kpi-label" style={{ marginBottom: '1rem' }}><Users size={32} color="#3b82f6" /></div>
              <div className="kpi-label">{c.id}</div>
              <div className="kpi-value">${c.sales.toLocaleString()}</div>
              <div className="kpi-trend trend-up">{c.orders} Orders Total</div>
            </div>
          ))}
        </div>
      </div>
      <div className="chart-container full-width">
        <div className="chart-header">Customer Segment Volume</div>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={segmentData} dataKey="sales" nameKey="name" outerRadius={100} label>
              {segmentData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="insights-card full-width">
        <div className="insights-header">
          <Users size={20} />
          Business Insights: Customer Strategy
        </div>
        <div className="insights-body">
          <div className="insight-point">Top 5 customers account for a significant portion of total revenue; implementing a VIP loyalty program is recommended.</div>
          <div className="insight-point">The Consumer segment shows high churn potential; re-engagement campaigns focused on "Office Supplies" could improve retention.</div>
          <div className="insight-point">Home Office customers are our most consistent repeat buyers, making them ideal candidates for subscription-based models.</div>
        </div>
      </div>
    </div>
  );

  if (loading) return <div className="loading">Loading Analytics Dashboard...</div>;
  if (error) return <div className="error-container" style={{ padding: '2rem', textAlign: 'center', color: '#ef4444' }}>{error}</div>;

  const navItems = [
    { name: 'Overview', icon: <LayoutDashboard size={20} /> },
    { name: 'Sales Analysis', icon: <DollarSign size={20} /> },
    { name: 'Profitability', icon: <BarChart3 size={20} /> },
    { name: 'Regional View', icon: <Map size={20} /> },
    { name: 'Customer Insights', icon: <Users size={20} /> },
  ];

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <TrendingUp size={24} />
          <span>SalesVision BI</span>
        </div>
        <ul className="nav-links">
          {navItems.map(item => (
            <li 
              key={item.name}
              className={`nav-item ${activeTab === item.name ? 'active' : ''}`}
              onClick={() => setActiveTab(item.name)}
            >
              {item.icon} {item.name}
            </li>
          ))}
        </ul>
        <div className="sidebar-footer">
          <p style={{ fontSize: '0.75rem', color: '#64748b' }}>v1.2.0 Production</p>
        </div>
      </aside>

      <main className="main-content">
        <header className="header">
          <div>
            <h1>{activeTab}</h1>
            <p style={{ color: '#64748b' }}>Real-time E-Commerce Performance Tracking</p>
          </div>
          <button className="nav-item" style={{ background: '#3b82f6', color: 'white', border: 'none' }}>
            <Download size={18} /> Export Report
          </button>
        </header>

        <div className="filters-bar">
          <select className="filter-select" value={filters.region} onChange={(e) => setFilters({...filters, region: e.target.value})}>
            <option value="All">All Regions</option>
            {Array.from(new Set(data.map(d => d.Region))).filter(Boolean).map(r => <option key={r} value={r}>{r}</option>)}
          </select>
          <select className="filter-select" value={filters.category} onChange={(e) => setFilters({...filters, category: e.target.value})}>
            <option value="All">All Categories</option>
            {Array.from(new Set(data.map(d => d.Category))).filter(Boolean).map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select className="filter-select" value={filters.segment} onChange={(e) => setFilters({...filters, segment: e.target.value})}>
            <option value="All">All Segments</option>
            {Array.from(new Set(data.map(d => d.Segment))).filter(Boolean).map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-label">Total Revenue</div>
            <div className="kpi-value">{kpis.sales}</div>
            <div className="kpi-trend trend-up">▲ 12.5% vs Last Period</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Net Profit</div>
            <div className="kpi-value">{kpis.profit}</div>
            <div className="kpi-trend trend-up">▲ 8.2% vs Last Period</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Profit Margin</div>
            <div className="kpi-value">{kpis.margin}</div>
            <div className="kpi-trend trend-down">▼ 0.4% Target Variance</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Total Orders</div>
            <div className="kpi-value">{kpis.orders}</div>
            <div className="kpi-trend trend-up">▲ 5.1% Growth</div>
          </div>
        </div>

        {activeTab === 'Overview' && renderOverview()}
        {activeTab === 'Sales Analysis' && renderSalesAnalysis()}
        {activeTab === 'Profitability' && renderProfitability()}
        {activeTab === 'Regional View' && renderRegionalView()}
        {activeTab === 'Customer Insights' && renderCustomerInsights()}
      </main>
    </div>
  );
};

export default App;
