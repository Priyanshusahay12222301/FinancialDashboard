import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Transaction, UserRole, AppState } from '../types';
import { mockTransactions } from '../data/mockData';

interface AppContextType extends AppState {
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  setRole: (role: UserRole) => void;
  toggleDarkMode: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = 'finance-dashboard-state';

export function AppProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [role, setRoleState] = useState<UserRole>('admin');
  const [darkMode] = useState(true);

  // Load from local storage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setTransactions(parsed.transactions || mockTransactions);
        setRoleState(parsed.role || 'admin');
      } catch (error) {
        console.error('Failed to parse stored data:', error);
        setTransactions(mockTransactions);
      }
    } else {
      setTransactions(mockTransactions);
    }
  }, []);

  // Save to local storage whenever state changes
  useEffect(() => {
    const state: AppState = { transactions, role, darkMode: true };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    
    // Apply dark mode class to document
    document.documentElement.classList.add('dark');
  }, [transactions, role, darkMode]);

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString()
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const updateTransaction = (id: string, updates: Partial<Transaction>) => {
    setTransactions(prev =>
      prev.map(t => (t.id === id ? { ...t, ...updates } : t))
    );
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
  };

  const toggleDarkMode = () => {
    return;
  };

  return (
    <AppContext.Provider
      value={{
        transactions,
        role,
        darkMode,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        setRole,
        toggleDarkMode
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}