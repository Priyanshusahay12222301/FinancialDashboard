import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { TransactionModal } from '../components/TransactionModal';
import { Plus, Search, Filter, Edit, Trash2, Download, ArrowUpDown, ShoppingBag, DollarSign, Heart, GraduationCap, Briefcase, Coffee, Car, TrendingUp, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { Transaction, FilterOptions } from '../types';
import { categories } from '../data/mockData';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../components/ui/alert-dialog';
import { toast } from 'sonner';
import { Badge } from '../components/ui/badge';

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

export default function Transactions() {
  const { transactions, role, addTransaction, updateTransaction, deleteTransaction } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [editingTransaction, setEditingTransaction] = useState<Transaction | undefined>();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [transactionToDelete, setTransactionToDelete] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState<FilterOptions>({
    searchTerm: '',
    sortBy: 'date',
    sortOrder: 'desc'
  });

  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    // Search filter
    if (filters.searchTerm) {
      const term = filters.searchTerm.toLowerCase();
      result = result.filter(
        t =>
          t.description.toLowerCase().includes(term) ||
          t.category.toLowerCase().includes(term)
      );
    }

    // Type filter
    if (filters.type) {
      result = result.filter(t => t.type === filters.type);
    }

    // Category filter
    if (filters.category) {
      result = result.filter(t => t.category === filters.category);
    }

    // Sort
    result.sort((a, b) => {
      const aValue = filters.sortBy === 'date' ? new Date(a.date).getTime() : a.amount;
      const bValue = filters.sortBy === 'date' ? new Date(b.date).getTime() : b.amount;

      if (filters.sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return result;
  }, [transactions, filters]);

  const handleAddClick = () => {
    setModalMode('add');
    setEditingTransaction(undefined);
    setModalOpen(true);
  };

  const handleEditClick = (transaction: Transaction) => {
    setModalMode('edit');
    setEditingTransaction(transaction);
    setModalOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    setTransactionToDelete(id);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (transactionToDelete) {
      deleteTransaction(transactionToDelete);
      toast.success('Transaction deleted successfully');
    }
    setDeleteDialogOpen(false);
    setTransactionToDelete(null);
  };

  const handleSave = (transaction: Omit<Transaction, 'id'>) => {
    if (modalMode === 'add') {
      addTransaction(transaction);
      toast.success('Transaction added successfully');
    } else if (editingTransaction) {
      updateTransaction(editingTransaction.id, transaction);
      toast.success('Transaction updated successfully');
    }
  };

  const handleExport = () => {
    const csv = [
      ['Date', 'Type', 'Category', 'Amount', 'Description'].join(','),
      ...filteredTransactions.map(t =>
        [t.date, t.type, t.category, t.amount, `"${t.description}"`].join(',')
      )
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transactions-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Transactions exported successfully');
  };

  const toggleSort = () => {
    setFilters(prev => ({
      ...prev,
      sortOrder: prev.sortOrder === 'asc' ? 'desc' : 'asc'
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Transactions</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage and track all your financial transactions
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExport} className="border-slate-300 dark:border-[#1F2937] text-slate-700 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-white/5">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          {role === 'admin' && (
            <Button
              onClick={handleAddClick}
              className="bg-indigo-600 hover:bg-indigo-700 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Transaction
            </Button>
          )}
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col lg:flex-row gap-4 items-start lg:items-center"
      >
        <div className="flex-1 w-full relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search transactions..."
            value={filters.searchTerm}
            onChange={(e) => setFilters(prev => ({ ...prev, searchTerm: e.target.value }))}
            className="pl-10 bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-500"
          />
        </div>
        
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className="lg:hidden bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10"
        >
          <Filter className="w-4 h-4 mr-2" />
          Filters
        </Button>

        <div className={`flex flex-col sm:flex-row gap-2 w-full lg:w-auto ${showFilters ? 'flex' : 'hidden lg:flex'}`}>
          <Select
            value={filters.type || 'all'}
            onValueChange={(value) =>
              setFilters(prev => ({ ...prev, type: value === 'all' ? undefined : value as 'income' | 'expense' }))
            }
          >
            <SelectTrigger className="w-full sm:w-40 bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-900 dark:text-white">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="income">Income</SelectItem>
              <SelectItem value="expense">Expense</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={filters.category || 'all'}
            onValueChange={(value) =>
              setFilters(prev => ({ ...prev, category: value === 'all' ? undefined : value as any }))
            }
          >
            <SelectTrigger className="w-full sm:w-48 bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-900 dark:text-white">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(cat => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={filters.sortBy}
            onValueChange={(value) =>
              setFilters(prev => ({ ...prev, sortBy: value as 'date' | 'amount' }))
            }
          >
            <SelectTrigger className="w-full sm:w-40 bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-900 dark:text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date">Sort by Date</SelectItem>
              <SelectItem value="amount">Sort by Amount</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" size="icon" onClick={toggleSort} className="bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10">
            <ArrowUpDown className="w-4 h-4" />
          </Button>
        </div>
      </motion.div>

      {/* Transactions List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-3"
      >
        {filteredTransactions.length === 0 ? (
          <div className="text-center py-16 rounded-2xl bg-white/90 dark:bg-[#111827] border border-slate-200 dark:border-[#1F2937]">
            <p className="text-slate-500 dark:text-gray-400 mb-4">No transactions found</p>
            {role === 'admin' && (
              <Button onClick={handleAddClick} className="bg-indigo-600 hover:bg-indigo-700">
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Transaction
              </Button>
            )}
          </div>
        ) : (
          <>
            {/* Summary stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6 rounded-2xl bg-white/90 dark:bg-[#111827] border border-slate-200 dark:border-[#1F2937]">
              <div>
                <p className="text-xs text-slate-500 dark:text-gray-500 uppercase tracking-wider mb-1">Total Found</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  {filteredTransactions.length} {filteredTransactions.length === 1 ? 'transaction' : 'transactions'}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-gray-500 uppercase tracking-wider mb-1">Total Income</p>
                <p className="text-2xl font-bold text-emerald-400 font-mono">
                  +${filteredTransactions
                    .filter(t => t.type === 'income')
                    .reduce((sum, t) => sum + t.amount, 0)
                    .toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-gray-500 uppercase tracking-wider mb-1">Total Expenses</p>
                <p className="text-2xl font-bold text-rose-400 font-mono">
                  -${filteredTransactions
                    .filter(t => t.type === 'expense')
                    .reduce((sum, t) => sum + t.amount, 0)
                    .toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
            </div>

            {/* Transaction cards */}
            <div className="space-y-2">
              {filteredTransactions.map((transaction, index) => {
                const IconComponent = categoryIcons[transaction.category]?.icon || DollarSign;
                const iconColor = categoryIcons[transaction.category]?.color || '#6B7280';
                const iconBg = categoryIcons[transaction.category]?.bgColor || 'rgba(107, 116, 128, 0.15)';

                return (
                  <motion.div
                    key={transaction.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.02 }}
                    className="rounded-xl p-4 transition-all hover:bg-slate-100 dark:hover:bg-white/[0.02] group"
                    style={{
                      background: 'var(--card)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <div className="flex items-center gap-4">
                      {/* Icon */}
                      <div
                        className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: iconBg }}
                      >
                        <IconComponent className="w-7 h-7" style={{ color: iconColor }} />
                      </div>

                      {/* Transaction details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 mb-1">
                          <h3 className="font-semibold text-slate-900 dark:text-white text-base truncate">
                            {transaction.description}
                          </h3>
                          <span
                            className={`text-xl font-bold font-mono flex-shrink-0 ${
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
                        </div>
                        
                        <div className="flex items-center gap-3 flex-wrap">
                          <Badge
                            className={`${
                              transaction.type === 'income'
                                ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                                : 'bg-rose-500/15 text-rose-400 border-rose-500/30'
                            } px-2 py-0.5 text-xs`}
                          >
                            {transaction.type}
                          </Badge>
                          <span className="text-sm text-slate-500 dark:text-gray-500">
                            {transaction.category}
                          </span>
                          <span className="text-slate-400 dark:text-gray-600">•</span>
                          <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-gray-500">
                            <Calendar className="w-3.5 h-3.5" />
                            {new Date(transaction.date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      {role === 'admin' && (
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEditClick(transaction)}
                            className="h-9 w-9 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteClick(transaction.id)}
                            className="h-9 w-9 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </>
        )}
      </motion.div>

      {/* Transaction Modal */}
      <TransactionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        transaction={editingTransaction}
        mode={modalMode}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the transaction.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmDelete} className="bg-red-600 hover:bg-red-700">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}