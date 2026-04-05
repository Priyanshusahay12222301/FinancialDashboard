import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Transaction, Category } from '../types';

interface SpendingChartProps {
  transactions: Transaction[];
}

const COLORS = [
  '#3b82f6', // blue
  '#8b5cf6', // purple
  '#ec4899', // pink
  '#f59e0b', // amber
  '#10b981', // emerald
  '#06b6d4', // cyan
  '#f97316', // orange
  '#6366f1', // indigo
  '#14b8a6', // teal
];

export function SpendingChart({ transactions }: SpendingChartProps) {
  // Calculate spending by category
  const expenseTransactions = transactions.filter(t => t.type === 'expense');
  const categoryTotals = expenseTransactions.reduce((acc, transaction) => {
    acc[transaction.category] = (acc[transaction.category] || 0) + transaction.amount;
    return acc;
  }, {} as Record<Category, number>);

  const chartData = Object.entries(categoryTotals)
    .map(([category, amount]) => ({
      name: category,
      value: parseFloat(amount.toFixed(2))
    }))
    .sort((a, b) => b.value - a.value);

  if (chartData.length === 0) {
    return (
      <div
        className="rounded-2xl overflow-hidden bg-white/90 dark:bg-[#111827] border border-slate-200 dark:border-[#1F2937]"
        style={{ backdropFilter: 'blur(12px)' }}
      >
        <Card className="border-0 bg-transparent shadow-none">
          <CardHeader>
            <CardTitle className="text-slate-900 dark:text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Spending by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex items-center justify-center text-slate-500 dark:text-gray-400">
              No expense data available
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div
      className="rounded-2xl overflow-hidden bg-white/90 dark:bg-[#111827] border border-slate-200 dark:border-[#1F2937]"
      style={{ backdropFilter: 'blur(12px)' }}
    >
      <Card className="border-0 bg-transparent shadow-none">
        <CardHeader>
          <CardTitle className="text-slate-900 dark:text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Spending by Category</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => `$${value.toLocaleString()}`}
                contentStyle={{
                  backgroundColor: '#111827',
                  border: '1px solid #1F2937',
                  borderRadius: '12px',
                  color: '#fff'
                }}
              />
              <Legend
                wrapperStyle={{ fontSize: '12px' }}
                formatter={(value) => <span className="text-slate-700 dark:text-gray-300">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}