export type ExpenseCategory = 
  | 'food'
  | 'travel'
  | 'shopping'
  | 'bills'
  | 'entertainment'
  | 'health'
  | 'education'
  | 'others';

export interface Expense {
  id: string;
  date: string;
  category: ExpenseCategory;
  totalAmount: number;
  spendingAmount: number;
  savingAmount: number;
  createdAt: Date;
}

export interface Investment {
  id: string;
  category: 'mutual-funds' | 'fixed-deposit' | 'gold' | 'emergency-fund' | 'others';
  amount: number;
  label: string;
}

export interface DashboardStats {
  totalBudget: number;
  totalSpent: number;
  totalSaved: number;
}

export const categoryConfig: Record<ExpenseCategory, { emoji: string; label: string; color: string }> = {
  food: { emoji: '🍽️', label: 'Food', color: 'hsl(var(--chart-food))' },
  travel: { emoji: '🚗', label: 'Travel', color: 'hsl(var(--chart-travel))' },
  shopping: { emoji: '🛍️', label: 'Shopping', color: 'hsl(var(--chart-shopping))' },
  bills: { emoji: '💡', label: 'Bills & Utilities', color: 'hsl(var(--chart-bills))' },
  entertainment: { emoji: '🎬', label: 'Entertainment', color: 'hsl(var(--chart-entertainment))' },
  health: { emoji: '🏥', label: 'Health', color: 'hsl(var(--chart-health))' },
  education: { emoji: '📚', label: 'Education', color: 'hsl(var(--chart-education))' },
  others: { emoji: '➕', label: 'Others', color: 'hsl(var(--chart-others))' },
};
