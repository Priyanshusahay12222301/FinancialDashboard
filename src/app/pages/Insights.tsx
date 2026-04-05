import React, { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, TrendingDown, AlertCircle, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { Category } from '../types';

export default function Insights() {
  const { transactions } = useApp();

  // Category colors for spending breakdown
  const categoryColors = ['#6366F1', '#F43F5E', '#F59E0B', '#10B981', '#8B5CF6'];

  // Calculate monthly spending
  const monthlyData = useMemo(() => {
    const months: Record<string, { income: number; expenses: number; month: string }> = {};

    transactions.forEach(t => {
      const date = new Date(t.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const monthName = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

      if (!months[monthKey]) {
        months[monthKey] = { month: monthName, income: 0, expenses: 0 };
      }

      if (t.type === 'income') {
        months[monthKey].income += t.amount;
      } else {
        months[monthKey].expenses += t.amount;
      }
    });

    return Object.entries(months)
      .sort(([keyA], [keyB]) => keyA.localeCompare(keyB))
      .map(([key, data]) => ({ ...data, id: key }));
  }, [transactions]);

  // Calculate highest spending category
  const categoryAnalysis = useMemo(() => {
    const expenseTransactions = transactions.filter(t => t.type === 'expense');
    const categoryTotals: Record<Category, number> = {} as Record<Category, number>;

    expenseTransactions.forEach(t => {
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
    });

    const sortedCategories = Object.entries(categoryTotals)
      .sort(([, a], [, b]) => b - a)
      .map(([category, amount]) => ({ category, amount }));

    return sortedCategories;
  }, [transactions]);

  // Calculate monthly comparison (current vs previous)
  const monthlyComparison = useMemo(() => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const currentMonthTransactions = transactions.filter(t => {
      const date = new Date(t.date);
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    });

    const lastMonthTransactions = transactions.filter(t => {
      const date = new Date(t.date);
      const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
      const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;
      return date.getMonth() === lastMonth && date.getFullYear() === lastMonthYear;
    });

    const currentIncome = currentMonthTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const currentExpenses = currentMonthTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const lastIncome = lastMonthTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const lastExpenses = lastMonthTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      current: { income: currentIncome, expenses: currentExpenses },
      last: { income: lastIncome, expenses: lastExpenses }
    };
  }, [transactions]);

  // Calculate average daily spending
  const averageDailySpending = useMemo(() => {
    const expenseTransactions = transactions.filter(t => t.type === 'expense');
    if (expenseTransactions.length === 0) return 0;

    const dates = expenseTransactions.map(t => new Date(t.date).getTime());
    const minDate = Math.min(...dates);
    const maxDate = Math.max(...dates);
    const daysDiff = Math.max(1, Math.ceil((maxDate - minDate) / (1000 * 60 * 60 * 24)));

    const totalExpenses = expenseTransactions.reduce((sum, t) => sum + t.amount, 0);
    return totalExpenses / daysDiff;
  }, [transactions]);

  // Calculate savings rate
  const savingsRate = useMemo(() => {
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    if (totalIncome === 0) return 0;
    return ((totalIncome - totalExpenses) / totalIncome) * 100;
  }, [transactions]);

  const incomeChange = monthlyComparison.last.income > 0
    ? ((monthlyComparison.current.income - monthlyComparison.last.income) / monthlyComparison.last.income * 100)
    : 0;

  const expenseChange = monthlyComparison.last.expenses > 0
    ? ((monthlyComparison.current.expenses - monthlyComparison.last.expenses) / monthlyComparison.last.expenses * 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Insights</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Analyze your spending patterns and financial trends
        </p>
      </motion.div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative overflow-hidden rounded-2xl bg-white/90 dark:bg-[#111827] border border-slate-200 dark:border-[#1F2937]"
          style={{
            backdropFilter: 'blur(12px)'
          }}
        >
          <Card className="border-0 bg-transparent shadow-none">
            <CardContent className="p-6 relative">
              {/* Large background number */}
              <div className="absolute right-2 top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none" style={{ fontSize: '120px', lineHeight: 1, fontWeight: 800 }}>
                {averageDailySpending.toFixed(0)}
              </div>
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 dark:text-gray-400">
                    Avg. Daily Spending
                  </p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
                    ${averageDailySpending.toFixed(2)}
                  </p>
                </div>
                <Calendar className="w-8 h-8 text-indigo-400" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="relative overflow-hidden rounded-2xl bg-white/90 dark:bg-[#111827] border border-slate-200 dark:border-[#1F2937]"
          style={{
            backdropFilter: 'blur(12px)'
          }}
        >
          <Card className="border-0 bg-transparent shadow-none">
            <CardContent className="p-6 relative">
              <div className="absolute right-2 top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none" style={{ fontSize: '120px', lineHeight: 1, fontWeight: 800 }}>
                {savingsRate.toFixed(0)}
              </div>
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 dark:text-gray-400">
                    Savings Rate
                  </p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
                    {savingsRate.toFixed(1)}%
                  </p>
                </div>
                <TrendingUp className={`w-8 h-8 ${savingsRate > 0 ? 'text-emerald-400' : 'text-rose-400'}`} />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative overflow-hidden rounded-2xl bg-white/90 dark:bg-[#111827] border border-slate-200 dark:border-[#1F2937]"
          style={{
            backdropFilter: 'blur(12px)'
          }}
        >
          <Card className="border-0 bg-transparent shadow-none">
            <CardContent className="p-6 relative">
              <div className="absolute right-2 top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none" style={{ fontSize: '120px', lineHeight: 1, fontWeight: 800 }}>
                {transactions.length}
              </div>
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 dark:text-gray-400">
                    Total Transactions
                  </p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
                    {transactions.length}
                  </p>
                </div>
                <AlertCircle className="w-8 h-8 text-violet-400" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="relative overflow-hidden rounded-2xl bg-white/90 dark:bg-[#111827] border border-slate-200 dark:border-[#1F2937]"
          style={{
            backdropFilter: 'blur(12px)'
          }}
        >
          <Card className="border-0 bg-transparent shadow-none">
            <CardContent className="p-6 relative">
              <div className="absolute right-2 top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none text-right" style={{ fontSize: '60px', lineHeight: 1, fontWeight: 800 }}>
                #{1}
              </div>
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 dark:text-gray-400">
                    Top Category
                  </p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2 truncate">
                    {categoryAnalysis[0]?.category || 'N/A'}
                  </p>
                </div>
                <TrendingDown className="w-8 h-8 text-amber-400" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Monthly Comparison */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-2xl overflow-hidden bg-white/90 dark:bg-[#111827] border border-slate-200 dark:border-[#1F2937]"
        style={{
          backdropFilter: 'blur(12px)'
        }}
      >
        <Card className="border-0 bg-transparent shadow-none">
          <CardHeader>
            <CardTitle className="text-slate-900 dark:text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Monthly Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-400">
                      This Month Income
                    </span>
                    <span className="text-sm font-semibold text-emerald-400">
                      ${monthlyComparison.current.income.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-white/10 rounded-full h-2">
                      <div
                        className="bg-emerald-500 h-2 rounded-full transition-all"
                        style={{
                          width: `${Math.min(100, (monthlyComparison.current.income / Math.max(monthlyComparison.current.income, monthlyComparison.last.income)) * 100)}%`
                        }}
                      />
                    </div>
                    <span className={`text-xs font-medium ${incomeChange >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {incomeChange >= 0 ? '+' : ''}{incomeChange.toFixed(1)}%
                    </span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-400">
                      This Month Expenses
                    </span>
                    <span className="text-sm font-semibold text-rose-400">
                      ${monthlyComparison.current.expenses.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-white/10 rounded-full h-2">
                      <div
                        className="bg-rose-500 h-2 rounded-full transition-all"
                        style={{
                          width: `${Math.min(100, (monthlyComparison.current.expenses / Math.max(monthlyComparison.current.expenses, monthlyComparison.last.expenses)) * 100)}%`
                        }}
                      />
                    </div>
                    <span className={`text-xs font-medium ${expenseChange <= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {expenseChange >= 0 ? '+' : ''}{expenseChange.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-400">
                      Last Month Income
                    </span>
                    <span className="text-sm font-semibold text-gray-300">
                      ${monthlyComparison.last.income.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex-1 bg-white/10 rounded-full h-2">
                    <div
                      className="bg-gray-500 h-2 rounded-full transition-all"
                      style={{
                        width: `${Math.min(100, (monthlyComparison.last.income / Math.max(monthlyComparison.current.income, monthlyComparison.last.income)) * 100)}%`
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-400">
                      Last Month Expenses
                    </span>
                    <span className="text-sm font-semibold text-gray-300">
                      ${monthlyComparison.last.expenses.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex-1 bg-white/10 rounded-full h-2">
                    <div
                      className="bg-gray-500 h-2 rounded-full transition-all"
                      style={{
                        width: `${Math.min(100, (monthlyComparison.last.expenses / Math.max(monthlyComparison.current.expenses, monthlyComparison.last.expenses)) * 100)}%`
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Monthly Trends Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="rounded-2xl overflow-hidden bg-white/90 dark:bg-[#111827] border border-slate-200 dark:border-[#1F2937]"
        style={{
          backdropFilter: 'blur(12px)'
        }}
      >
        <Card className="border-0 bg-transparent shadow-none">
          <CardHeader>
            <CardTitle className="text-slate-900 dark:text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Income vs Expenses Trend</CardTitle>
          </CardHeader>
          <CardContent>
            {monthlyData.length === 0 ? (
              <div className="h-[300px] flex items-center justify-center text-gray-400">
                No data available
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 12, fill: '#6B7280' }}
                    stroke="#1F2937"
                  />
                  <YAxis
                    tick={{ fontSize: 12, fill: '#6B7280' }}
                    tickFormatter={(value) => `$${value.toLocaleString()}`}
                    stroke="#1F2937"
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(99, 102, 241, 0.1)' }}
                    contentStyle={{
                      backgroundColor: '#111827',
                      border: '1px solid #1F2937',
                      borderRadius: '12px',
                      color: '#fff',
                      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5)'
                    }}
                    itemStyle={{
                      color: '#fff'
                    }}
                    labelStyle={{
                      color: '#fff',
                      fontWeight: 600,
                      marginBottom: '8px'
                    }}
                    formatter={(value: number) => `$${value.toLocaleString()}`}
                  />
                  <Legend 
                    wrapperStyle={{ color: '#9CA3AF' }}
                    iconType="circle"
                  />
                  <Bar dataKey="income" fill="#10B981" name="Income" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="expenses" fill="#F43F5E" name="Expenses" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Top Spending Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-2xl overflow-hidden bg-white/90 dark:bg-[#111827] border border-slate-200 dark:border-[#1F2937]"
        style={{
          backdropFilter: 'blur(12px)'
        }}
      >
        <Card className="border-0 bg-transparent shadow-none">
          <CardHeader>
            <CardTitle className="text-slate-900 dark:text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Top Spending Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {categoryAnalysis.length === 0 ? (
                <p className="text-center text-gray-400 py-8">
                  No expense data available
                </p>
              ) : (
                categoryAnalysis.slice(0, 5).map((item, index) => {
                  const maxAmount = categoryAnalysis[0].amount;
                  const percentage = (item.amount / maxAmount) * 100;
                  const color = categoryColors[index % categoryColors.length];

                  return (
                    <motion.div
                      key={item.category}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.05 }}
                      className="space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-300">
                          {item.category}
                        </span>
                        <span className="text-sm font-semibold text-white">
                          ${item.amount.toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                          })}
                        </span>
                      </div>
                      <div className="relative w-full bg-white/10 rounded-full h-2">
                        <motion.div
                          className="absolute top-0 left-0 h-2 rounded-full"
                          style={{ backgroundColor: color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${percentage}%` }}
                          transition={{ duration: 0.5, delay: 0.4 + index * 0.05 }}
                        />
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}