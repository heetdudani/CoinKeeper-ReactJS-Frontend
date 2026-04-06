// src/pages/Dashboard.jsx
import { TrendingUp, ArrowDownRight, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  // Mock data representing what you'd fetch from your API
  const user = { Username: 'Admin', Balance: 12500.50 };
  const income = 4500.00;
  const expense = 1200.00;
  
  const history = [
    { id: 1, Category: 'Groceries', Description: 'Supermarket', Amount: 150, Date: '2026-04-05', transection_Type: 'Debited' },
    { id: 2, Category: 'Salary', Description: 'April Paycheck', Amount: 4000, Date: '2026-04-01', transection_Type: 'Credited' },
  ];

  const expenseCategories = [
    { category: 'Food', amount: 450, percentage: 45, colorClass: 'bg-indigo-500' },
    { category: 'Transport', amount: 150, percentage: 15, colorClass: 'bg-pink-500' },
  ];

  return (
    <main className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white">Dashboard</h1>
        <span className="text-base sm:text-lg font-medium text-gray-800 dark:text-white">Welcome, {user.Username}</span>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
        {/* Balance Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-semibold text-gray-600 dark:text-gray-300">Total Balance</h2>
            <span className="text-primary-500 text-2xl">₹</span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold mt-4 text-gray-800 dark:text-white">₹{user.Balance.toFixed(2)}</p>
          <p className="text-sm text-green-500 mt-2 flex items-center">
            <TrendingUp className="mr-1 w-4 h-4" /> 12% from last month
          </p>
        </div>
        
        {/* Income Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-semibold text-gray-600 dark:text-gray-300">Income</h2>
            <ArrowDownRight className="text-green-500 w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold mt-4 text-gray-800 dark:text-white">₹{income.toFixed(2)}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">This month</p>
        </div>
        
        {/* Expenses Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 sm:p-6 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-semibold text-gray-600 dark:text-gray-300">Expenses</h2>
            <ArrowUpRight className="text-red-500 w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold mt-4 text-gray-800 dark:text-white">₹{expense.toFixed(2)}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">This month</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6">
        {/* Recent Transactions */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-2">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 dark:text-white">Recent Transactions</h2>
            <Link to="/transactions" className="text-sm text-primary-500 hover:underline">View All</Link>
          </div>
          <div className="space-y-4">
            {history.length === 0 ? (
              <p className="text-sm text-gray-500 dark:text-gray-400">No transactions found.</p>
            ) : (
              history.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition">
                  <div className="flex items-center min-w-0 flex-1">
                    <div className={`p-2 sm:p-3 rounded-full mr-3 sm:mr-4 flex-shrink-0 ${item.transection_Type === 'Debited' ? 'bg-red-100 dark:bg-red-900/30' : 'bg-green-100 dark:bg-green-900/30'}`}>
                      {item.transection_Type === 'Debited' 
                        ? <ArrowUpRight className="text-red-500 w-4 h-4 sm:w-5 sm:h-5" />
                        : <ArrowDownLeft className="text-green-500 w-4 h-4 sm:w-5 sm:h-5" />
                      }
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-medium text-gray-800 dark:text-white text-sm sm:text-base truncate">{item.Category}</h3>
                      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">{item.Description}</p>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0 ml-2">
                    <p className={`font-medium text-sm sm:text-base ${item.transection_Type === 'Debited' ? 'text-red-500' : 'text-green-500'}`}>
                      {item.transection_Type === 'Debited' ? '-' : '+'} ₹{item.Amount}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{item.Date}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
        
        {/* Expense Categories */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 dark:text-white mb-6">Expense Categories</h2>
          <div className="space-y-4">
            {expenseCategories.map((item, idx) => (
              <div key={idx}>
                <div className="flex flex-col sm:flex-row justify-between mb-1 gap-1">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.category}</span>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">₹{item.amount.toFixed(2)}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                  <div className={`${item.colorClass} h-2.5 rounded-full`} style={{ width: `${item.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}