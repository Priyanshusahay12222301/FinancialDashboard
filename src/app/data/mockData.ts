import { Transaction, Category } from '../types';

export const mockTransactions: Transaction[] = [
  {
    id: '1',
    date: '2026-04-01',
    amount: 5000,
    category: 'Salary',
    type: 'income',
    description: 'Monthly salary'
  },
  {
    id: '2',
    date: '2026-04-01',
    amount: 1200,
    category: 'Freelance',
    type: 'income',
    description: 'Website development project'
  },
  {
    id: '3',
    date: '2026-03-31',
    amount: 85.50,
    category: 'Food & Dining',
    type: 'expense',
    description: 'Grocery shopping'
  },
  {
    id: '4',
    date: '2026-03-30',
    amount: 250,
    category: 'Shopping',
    type: 'expense',
    description: 'New running shoes'
  },
  {
    id: '5',
    date: '2026-03-29',
    amount: 45,
    category: 'Transportation',
    type: 'expense',
    description: 'Gas station'
  },
  {
    id: '6',
    date: '2026-03-28',
    amount: 120,
    category: 'Utilities',
    type: 'expense',
    description: 'Electricity bill'
  },
  {
    id: '7',
    date: '2026-03-27',
    amount: 60,
    category: 'Entertainment',
    type: 'expense',
    description: 'Movie tickets and dinner'
  },
  {
    id: '8',
    date: '2026-03-25',
    amount: 300,
    category: 'Healthcare',
    type: 'expense',
    description: 'Doctor visit'
  },
  {
    id: '9',
    date: '2026-03-20',
    amount: 150,
    category: 'Food & Dining',
    type: 'expense',
    description: 'Restaurants this week'
  },
  {
    id: '10',
    date: '2026-03-15',
    amount: 800,
    category: 'Investment',
    type: 'income',
    description: 'Stock dividends'
  },
  {
    id: '11',
    date: '2026-03-10',
    amount: 200,
    category: 'Education',
    type: 'expense',
    description: 'Online course subscription'
  },
  {
    id: '12',
    date: '2026-03-05',
    amount: 95,
    category: 'Shopping',
    type: 'expense',
    description: 'Clothing'
  },
  {
    id: '13',
    date: '2026-03-01',
    amount: 5000,
    category: 'Salary',
    type: 'income',
    description: 'Monthly salary'
  },
  {
    id: '14',
    date: '2026-02-28',
    amount: 75,
    category: 'Entertainment',
    type: 'expense',
    description: 'Concert tickets'
  },
  {
    id: '15',
    date: '2026-02-25',
    amount: 180,
    category: 'Food & Dining',
    type: 'expense',
    description: 'Groceries and dining out'
  },
  {
    id: '16',
    date: '2026-02-20',
    amount: 600,
    category: 'Freelance',
    type: 'income',
    description: 'Consulting work'
  },
  {
    id: '17',
    date: '2026-02-15',
    amount: 50,
    category: 'Transportation',
    type: 'expense',
    description: 'Public transport pass'
  },
  {
    id: '18',
    date: '2026-02-10',
    amount: 400,
    category: 'Shopping',
    type: 'expense',
    description: 'Electronics'
  },
  {
    id: '19',
    date: '2026-02-05',
    amount: 110,
    category: 'Utilities',
    type: 'expense',
    description: 'Internet and water bill'
  },
  {
    id: '20',
    date: '2026-02-01',
    amount: 5000,
    category: 'Salary',
    type: 'income',
    description: 'Monthly salary'
  },
  {
    id: '21',
    date: '2026-01-28',
    amount: 135,
    category: 'Food & Dining',
    type: 'expense',
    description: 'Weekly groceries'
  },
  {
    id: '22',
    date: '2026-01-20',
    amount: 500,
    category: 'Investment',
    type: 'income',
    description: 'Investment returns'
  },
  {
    id: '23',
    date: '2026-01-15',
    amount: 220,
    category: 'Healthcare',
    type: 'expense',
    description: 'Pharmacy and prescription'
  },
  {
    id: '24',
    date: '2026-01-10',
    amount: 90,
    category: 'Entertainment',
    type: 'expense',
    description: 'Streaming subscriptions'
  }
];

export const categories: Category[] = [
  'Salary',
  'Freelance',
  'Investment',
  'Food & Dining',
  'Shopping',
  'Transportation',
  'Utilities',
  'Entertainment',
  'Healthcare',
  'Education',
  'Other'
];

export const incomeCategories: Category[] = ['Salary', 'Freelance', 'Investment', 'Other'];
export const expenseCategories: Category[] = [
  'Food & Dining',
  'Shopping',
  'Transportation',
  'Utilities',
  'Entertainment',
  'Healthcare',
  'Education',
  'Other'
];
