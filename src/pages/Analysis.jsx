// src/pages/Analysis.jsx
import { useState, useMemo } from 'react';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement, Filler
} from 'chart.js';
import { Doughnut, Line } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement, Filler);

export default function Analysis() {
  const username = "Admin"; // Mock user
  
  // 1. Mock Data (Replace with API call later)
  const transactions = [
    { id: 1, date: '2026-04-05', description: 'Supermarket', category: 'Food', type: 'Debited', amount: 150 },
    { id: 2, date: '2026-04-01', description: 'April Paycheck', category: 'Income', type: 'Credited', amount: 4000 },
    { id: 3, date: '2026-04-12', description: 'Uber', category: 'Transportation', type: 'Debited', amount: 45 },
    { id: 4, date: '2026-03-15', description: 'Electric Bill', category: 'Utilities', type: 'Debited', amount: 120 },
    { id: 5, date: '2026-03-01', description: 'March Paycheck', category: 'Income', type: 'Credited', amount: 4000 },
    { id: 6, date: '2025-12-20', description: 'Holiday Gifts', category: 'Entertainment', type: 'Debited', amount: 350 },
  ];

  // 2. Filter State
  const [periodType, setPeriodType] = useState('overall');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('');

  // 3. Extract Available Years and Months for Selectors
  const { years, months } = useMemo(() => {
    const y = new Set();
    const m = new Set();
    transactions.forEach(t => {
      const date = new Date(t.date);
      y.add(date.getFullYear().toString());
      m.add(`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`);
    });
    return { years: Array.from(y).sort(), months: Array.from(m).sort() };
  }, [transactions]);

  // Set default dropdown values if none selected
  if (!selectedYear && years.length > 0) setSelectedYear(years[years.length - 1]);
  if (!selectedMonth && months.length > 0) setSelectedMonth(months[months.length - 1]);

  // 4. Filter Data Based on State
  const filteredData = useMemo(() => {
    return transactions.filter(t => {
      if (periodType === 'overall') return true;
      if (periodType === 'yearly') return t.date.startsWith(selectedYear);
      if (periodType === 'monthly') return t.date.startsWith(selectedMonth);
      return true;
    });
  }, [transactions, periodType, selectedYear, selectedMonth]);

  // 5. Calculate KPIs
  const kpis = useMemo(() => {
    let income = 0, expenses = 0;
    filteredData.forEach(t => {
      if (t.type === 'Credited') income += t.amount;
      else expenses += t.amount;
    });
    return { income, expenses, net: income - expenses };
  }, [filteredData]);

  // 6. Chart Data Preparation
  const categoryData = useMemo(() => {
    const map = {};
    filteredData.forEach(t => {
      if (t.type === 'Debited' && t.category !== 'Income') {
        map[t.category] = (map[t.category] || 0) + t.amount;
      }
    });
    return map;
  }, [filteredData]);

  const doughnutData = {
    labels: Object.keys(categoryData).length > 0 ? Object.keys(categoryData) : ['No Data'],
    datasets: [{
      data: Object.values(categoryData).length > 0 ? Object.values(categoryData) : [1],
      backgroundColor: Object.keys(categoryData).length > 0 
        ? ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#3b82f6'] 
        : ['#d1d5db'],
      borderWidth: 0,
    }]
  };

  const lineData = useMemo(() => {
    let labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    let inc = new Array(12).fill(0);
    let exp = new Array(12).fill(0);

    if (periodType === 'monthly') {
      const [year, month] = selectedMonth.split('-');
      const days = new Date(year, month, 0).getDate();
      labels = Array.from({ length: days }, (_, i) => i + 1);
      inc = new Array(days).fill(0);
      exp = new Array(days).fill(0);

      filteredData.forEach(t => {
        const day = parseInt(t.date.split('-')[2]) - 1;
        if (t.type === 'Credited') inc[day] += t.amount;
        else exp[day] += t.amount;
      });
    } else {
      filteredData.forEach(t => {
        const month = parseInt(t.date.split('-')[1]) - 1;
        if (t.type === 'Credited') inc[month] += t.amount;
        else exp[month] += t.amount;
      });
    }

    return {
      labels,
      datasets: [
        { label: 'Income', data: inc, borderColor: '#10b981', backgroundColor: 'rgba(16, 185, 129, 0.1)', fill: true, tension: 0.3 },
        { label: 'Expenses', data: exp, borderColor: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.1)', fill: true, tension: 0.3 }
      ]
    };
  }, [filteredData, periodType, selectedMonth]);

  const chartOptions = { responsive: true, maintainAspectRatio: false };

  return (
    <main className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white">Analysis</h1>
        <span className="text-base sm:text-lg font-medium text-gray-800 dark:text-white">Welcome, {username}</span>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-wrap gap-2 items-center">
        <select 
          value={periodType} 
          onChange={(e) => setPeriodType(e.target.value)}
          className="bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 px-4 py-2 rounded-md text-sm font-medium"
        >
          <option value="overall">Overall</option>
          <option value="yearly">Yearly</option>
          <option value="monthly">Monthly</option>
        </select>
        
        {periodType === 'yearly' && (
          <select 
            value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)}
            className="bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 px-4 py-2 rounded-md text-sm font-medium"
          >
            {years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        )}

        {periodType === 'monthly' && (
          <select 
            value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)}
            className="bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 px-4 py-2 rounded-md text-sm font-medium"
          >
            {months.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        )}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 flex items-center">
          <div className="flex-shrink-0 bg-green-100 dark:bg-green-900/30 p-3 rounded-full">
            <TrendingUp className="w-6 h-6 text-green-500" />
          </div>
          <div className="ml-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total Income</h3>
            <p className="text-3xl font-bold text-green-500">₹{kpis.income.toFixed(2)}</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 flex items-center">
          <div className="flex-shrink-0 bg-red-100 dark:bg-red-900/30 p-3 rounded-full">
            <TrendingDown className="w-6 h-6 text-red-500" />
          </div>
          <div className="ml-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total Expenses</h3>
            <p className="text-3xl font-bold text-red-500">₹{kpis.expenses.toFixed(2)}</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 flex items-center">
          <div className="flex-shrink-0 bg-primary-100 dark:bg-primary-900/30 p-3 rounded-full">
            <DollarSign className="w-6 h-6 text-primary-500" />
          </div>
          <div className="ml-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Net Savings</h3>
            <p className={`text-3xl font-bold ${kpis.net >= 0 ? 'text-gray-800 dark:text-white' : 'text-red-500'}`}>₹{kpis.net.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Expense Breakdown</h3>
          <div className="relative h-64 sm:h-80">
            <Doughnut data={doughnutData} options={{ ...chartOptions, plugins: { legend: { position: 'bottom' } } }} />
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Income vs. Expense Trend</h3>
          <div className="relative h-64 sm:h-80">
            <Line data={lineData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
          <h3 className="p-4 sm:p-6 text-xl font-semibold text-gray-800 dark:text-white">Spending by Category</h3>
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Category</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Total</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">%</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {Object.entries(categoryData).sort((a, b) => b[1] - a[1]).map(([cat, amt]) => (
                <tr key={cat} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-4 py-4 text-sm font-medium text-gray-900 dark:text-white">{cat}</td>
                  <td className="px-4 py-4 text-sm text-gray-500 dark:text-gray-400">₹{amt.toFixed(2)}</td>
                  <td className="px-4 py-4 text-sm text-gray-500 dark:text-gray-400">
                    {kpis.expenses > 0 ? ((amt / kpis.expenses) * 100).toFixed(1) : 0}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
          <h3 className="p-4 sm:p-6 text-xl font-semibold text-gray-800 dark:text-white">Recent Transactions</h3>
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Date</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Description</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Amount</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredData.slice(0, 5).map(t => (
                <tr key={t.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-4 py-4 text-sm text-gray-900 dark:text-white">{t.date}</td>
                  <td className="px-4 py-4 text-sm text-gray-900 dark:text-white">{t.description}</td>
                  <td className={`px-4 py-4 text-sm font-medium ${t.type === 'Credited' ? 'text-green-500' : 'text-red-500'}`}>
                    {t.type === 'Credited' ? '+' : '-'}₹{t.amount.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}