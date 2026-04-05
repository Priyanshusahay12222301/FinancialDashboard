import React from 'react';
import { useApp } from '../context/AppContext';
import { SummaryCard } from '../components/SummaryCard';
import { BalanceChart } from '../components/BalanceChart';
import { SpendingChart } from '../components/SpendingChart';
import { Wallet, TrendingUp, TrendingDown, Plus, ShoppingBag, DollarSign, Heart, GraduationCap, Briefcase, Coffee, Car } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useNavigate } from 'react-router';
import { useState } from 'react';

// Category icon mapping
const categoryIcons: Record<string, { icon: any; color: string; bgColor: string }> = {
  'Salary': { icon: DollarSign, color: '#10B981', bgColor: 'rgba(16, 185, 129, 0.15)' },
  'Freelance': { icon: Briefcase, color: '#10B981', bgColor: 'rgba(16, 185, 129, 0.15)' },
  'Investment': { icon: TrendingUp, color: '#10B981', bgColor: 'rgba(16, 185, 129, 0.15)' },
  'Food & Dining': { icon: Coffee, color: '#F59E0B', bgColor: 'rgba(245, 158, 11, 0.15)' },
  'Shopping': { icon: ShoppingBag, color: '#6366F1', bgColor: 'rgba(99, 102, 241, 0.15)' },
  'Transportation': { icon: Car, color: '#8B5CF6', bgColor: 'rgba(139, 92, 246, 0.15)' },
  'Utilities': { icon: Heart, color: '#EC4899', bgColor: 'rgba(236, 72, 153, 0.15)' },
  'Entertainment': { icon: Coffee, color: '#F97316', bgColor: 'rgba(249, 115, 22, 0.15)' },
  'Healthcare': { icon: Heart, color: '#EF4444', bgColor: 'rgba(239, 68, 68, 0.15)' },
  'Education': { icon: GraduationCap, color: '#06B6D4', bgColor: 'rgba(6, 182, 212, 0.15)' },
  'Other': { icon: DollarSign, color: '#6B7280', bgColor: 'rgba(107, 116, 128, 0.15)' }
};

export default function Dashboard() {
  const { transactions, role } = useApp();
  const navigate = useNavigate();
  const [transactionFilter, setTransactionFilter] = useState<'all' | 'income' | 'expense' | 'thisMonth'>('all');

  // Calculate totals
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  // Calculate month-over-month changes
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

  const currentMonthIncome = currentMonthTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const lastMonthIncome = lastMonthTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const currentMonthExpenses = currentMonthTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const lastMonthExpenses = lastMonthTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const incomeChange = lastMonthIncome > 0
    ? ((currentMonthIncome - lastMonthIncome) / lastMonthIncome * 100).toFixed(1)
    : '0';

  const expenseChange = lastMonthExpenses > 0
    ? ((currentMonthExpenses - lastMonthExpenses) / lastMonthExpenses * 100).toFixed(1)
    : '0';

  // Filter transactions for recent section
  const getFilteredTransactions = () => {
    let filtered = [...transactions];
    
    if (transactionFilter === 'income') {
      filtered = filtered.filter(t => t.type === 'income');
    } else if (transactionFilter === 'expense') {
      filtered = filtered.filter(t => t.type === 'expense');
    } else if (transactionFilter === 'thisMonth') {
      filtered = currentMonthTransactions;
    }
    
    return filtered
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 7);
  };

  const recentTransactions = getFilteredTransactions();

  // Calculate stats for recent transactions
  const recentIncome = recentTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const recentExpenses = recentTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const recentNet = recentIncome - recentExpenses;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Welcome back! Here's your financial overview.
          </p>
        </div>
        {role === 'admin' && (
          <Button
            onClick={() => navigate('/transactions')}
            className="bg-indigo-600 hover:bg-indigo-700 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Transaction
          </Button>
        )}
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard
          title="Total Balance"
          value={`$${balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          icon={Wallet}
          gradient="bg-indigo-500/15 text-indigo-400"
        />
        <SummaryCard
          title="Total Income"
          value={`$${currentMonthIncome.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          change={{
            value: `${Math.abs(parseFloat(incomeChange))}%`,
            isPositive: parseFloat(incomeChange) >= 0
          }}
          icon={TrendingUp}
          gradient="bg-emerald-500/15 text-emerald-400"
        />
        <SummaryCard
          title="Total Expenses"
          value={`$${currentMonthExpenses.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          change={{
            value: `${Math.abs(parseFloat(expenseChange))}%`,
            isPositive: parseFloat(expenseChange) < 0
          }}
          icon={TrendingDown}
          gradient="bg-rose-500/15 text-rose-400"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <BalanceChart transactions={transactions} />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <SpendingChart transactions={transactions} />
        </motion.div>
      </div>

      {/* Recent Transactions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-2xl p-6 bg-white/90 dark:bg-[#111827] border border-slate-200 dark:border-[#1F2937]"
        style={{
          backdropFilter: 'blur(12px)'
        }}
      >
        {/* Header with title, count badge, and view all */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
              Recent Transactions
            </h2>
            <Badge className="bg-indigo-500/20 text-indigo-300 border-indigo-500/30 px-2.5 py-0.5">
              {recentTransactions.length} {recentTransactions.length === 1 ? 'entry' : 'entries'}
            </Badge>
          </div>
          <Button
            variant="link"
            size="sm"
            onClick={() => navigate('/transactions')}
            className="text-indigo-400 hover:text-indigo-300 p-0"
          >
            View all →
          </Button>
        </div>

        {/* Filter buttons */}
        <div className="flex gap-2 mb-6 flex-wrap">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTransactionFilter('all')}
            className={`rounded-full ${
              transactionFilter === 'all'
                ? 'bg-indigo-500/20 text-indigo-300 hover:bg-indigo-500/30'
                : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-gray-300 hover:bg-slate-100 dark:hover:bg-white/5'
            }`}
          >
            All
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTransactionFilter('income')}
            className={`rounded-full ${
              transactionFilter === 'income'
                ? 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30'
                : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-gray-300 hover:bg-slate-100 dark:hover:bg-white/5'
            }`}
          >
            Income
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTransactionFilter('expense')}
            className={`rounded-full ${
              transactionFilter === 'expense'
                ? 'bg-rose-500/20 text-rose-300 hover:bg-rose-500/30'
                : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-gray-300 hover:bg-slate-100 dark:hover:bg-white/5'
            }`}
          >
            Expenses
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTransactionFilter('thisMonth')}
            className={`rounded-full ${
              transactionFilter === 'thisMonth'
                ? 'bg-violet-500/20 text-violet-300 hover:bg-violet-500/30'
                : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-gray-300 hover:bg-slate-100 dark:hover:bg-white/5'
            }`}
          >
            This Month
          </Button>
        </div>

        {/* Transactions list */}
        <div className="space-y-0 mb-6">
          {recentTransactions.length === 0 ? (
            <p className="text-center text-slate-500 dark:text-gray-400 py-8">
              No transactions yet
            </p>
          ) : (
            recentTransactions.map((transaction, index) => {
              const IconComponent = categoryIcons[transaction.category]?.icon || DollarSign;
              const iconColor = categoryIcons[transaction.category]?.color || '#6B7280';
              const iconBg = categoryIcons[transaction.category]?.bgColor || 'rgba(107, 116, 128, 0.15)';

              return (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between py-4 px-4 rounded-lg transition-all hover:bg-slate-100 dark:hover:bg-white/[0.03]"
                >
                  <div className="flex items-center gap-4 flex-1">
                    {/* Icon */}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: iconBg }}
                    >
                      <IconComponent className="w-6 h-6" style={{ color: iconColor }} />
                    </div>

                    {/* Transaction details */}
                    <div className="flex-1">
                      <p className="font-semibold text-slate-900 dark:text-white text-base">
                        {transaction.description}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm text-slate-500 dark:text-gray-500">
                          {transaction.category}
                        </span>
                        <span className="text-slate-400 dark:text-gray-600">•</span>
                        <span className="text-sm text-slate-500 dark:text-gray-500">
                          {new Date(transaction.date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Amount and badge */}
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-lg font-bold font-mono ${
                        transaction.type === 'income'
                          ? 'text-emerald-400'
                          : 'text-rose-400'
                      }`}
                    >
                      {transaction.type === 'income' ? '+' : '-'}$
                      {transaction.amount.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                      })}
                    </span>
                    <Badge
                      className={`${
                        transaction.type === 'income'
                          ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                          : 'bg-rose-500/15 text-rose-400 border-rose-500/30'
                      } px-2.5 py-0.5 text-xs`}
                    >
                      {transaction.type}
                    </Badge>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Summary stats */}
        {recentTransactions.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-200 dark:border-[#1F2937]">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Total In</p>
              <p className="text-lg font-bold text-emerald-400 font-mono">
                +${recentIncome.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Total Out</p>
              <p className="text-lg font-bold text-rose-400 font-mono">
                -${recentExpenses.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Net</p>
              <p className={`text-lg font-bold font-mono ${recentNet >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {recentNet >= 0 ? '+' : ''}${recentNet.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Transactions</p>
              <p className="text-lg font-bold text-slate-900 dark:text-white">
                {recentTransactions.length}
              </p>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}