import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Transaction } from '../types';

interface BalanceChartProps {
  transactions: Transaction[];
}

export function BalanceChart({ transactions }: BalanceChartProps) {
  // Sort transactions by date
  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  // Calculate running balance
  let runningBalance = 0;
  const balanceData = sortedTransactions.map((transaction) => {
    if (transaction.type === 'income') {
      runningBalance += transaction.amount;
    } else {
      runningBalance -= transaction.amount;
    }

    return {
      date: new Date(transaction.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      }),
      balance: parseFloat(runningBalance.toFixed(2))
    };
  });

  // Get only every nth point for cleaner chart on mobile
  const step = Math.max(1, Math.floor(balanceData.length / 12));
  const chartData = balanceData.filter((_, index) => index % step === 0 || index === balanceData.length - 1);

  return (
    <div
      className="rounded-2xl overflow-hidden bg-white/90 dark:bg-[#111827] border border-slate-200 dark:border-[#1F2937]"
      style={{ backdropFilter: 'blur(12px)' }}
    >
      <Card className="border-0 bg-transparent shadow-none">
        <CardHeader>
          <CardTitle className="text-slate-900 dark:text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Balance Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 12, fill: '#6B7280' }}
              />
              <YAxis
                tick={{ fontSize: 12, fill: '#6B7280' }}
                tickFormatter={(value) => `$${value.toLocaleString()}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#111827',
                  border: '1px solid #1F2937',
                  borderRadius: '12px',
                  color: '#fff'
                }}
                formatter={(value: number) => [`$${value.toLocaleString()}`, 'Balance']}
              />
              <Line
                type="monotone"
                dataKey="balance"
                stroke="#6366F1"
                strokeWidth={2}
                dot={{ fill: '#6366F1', r: 3 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}