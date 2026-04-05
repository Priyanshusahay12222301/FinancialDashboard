import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { motion } from 'motion/react';

interface SummaryCardProps {
  title: string;
  value: string;
  change?: {
    value: string;
    isPositive: boolean;
  };
  icon: LucideIcon;
  gradient: string;
  accentColor?: string;
}

export function SummaryCard({ title, value, change, icon: Icon, gradient, accentColor = '#f43f5e' }: SummaryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="relative overflow-hidden rounded-2xl bg-white/90 dark:bg-[#111827] border border-slate-200 dark:border-[#1F2937]"
      style={{
        backdropFilter: 'blur(12px)'
      }}
    >
      <Card className="border-0 bg-transparent shadow-none">
        <CardContent className="p-6 relative">
          {/* Large faded icon watermark */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-5">
            <Icon className="w-20 h-20" />
          </div>

          <div className="relative z-10">
            <div className="flex items-start justify-between mb-4">
              <p className="text-sm font-medium text-slate-500 dark:text-gray-400">
                {title}
              </p>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${gradient}`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
            </div>
            
            <p className="text-4xl font-semibold text-slate-900 dark:text-white mb-3">
              {value}
            </p>

            {/* Sparkline placeholder area */}
            <div className="h-8 mb-2">
              {change && (
                <p
                  className={`text-sm font-medium flex items-center gap-1 ${
                    change.isPositive
                      ? 'text-emerald-400'
                      : 'text-rose-400'
                  }`}
                >
                  {change.isPositive ? '↑' : '↓'} {change.value}
                  <span className="text-slate-500 dark:text-gray-500">vs last month</span>
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}