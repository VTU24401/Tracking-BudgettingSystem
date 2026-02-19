import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { Investment, DashboardStats } from '@/types/expense';

interface BudgetData {
  monthlySalary: number;
  spendingLimit: number;
  savingsAmount: number;
  expenses: BudgetExpense[];
}

interface BudgetExpense {
  id: string;
  amount: number;
  purpose: string;
  time: string;
  day: string;
  date: string;
}

interface ExpenseContextType {
  budgetData: BudgetData;
  setBudgetData: (data: Partial<BudgetData>) => void;
  addBudgetExpense: (expense: Omit<BudgetExpense, 'id'>) => void;
  investments: Investment[];
  updateInvestment: (id: string, amount: number) => void;
  stats: DashboardStats;
  totalAvailableForInvestment: number;
  totalInvested: number;
}

const ExpenseContext = createContext<ExpenseContextType | null>(null);

export const useExpenses = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpenses must be used within ExpenseProvider');
  }
  return context;
};

const defaultInvestments: Investment[] = [
  { id: '1', category: 'mutual-funds', amount: 0, label: 'Mutual Funds' },
  { id: '2', category: 'fixed-deposit', amount: 0, label: 'Fixed Deposit' },
  { id: '3', category: 'gold', amount: 0, label: 'Gold' },
  { id: '4', category: 'emergency-fund', amount: 0, label: 'Emergency Fund' },
  { id: '5', category: 'others', amount: 0, label: 'Others' },
];

const defaultBudgetData: BudgetData = {
  monthlySalary: 0,
  spendingLimit: 0,
  savingsAmount: 0,
  expenses: [],
};

export const ExpenseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [budgetData, setBudgetDataState] = useState<BudgetData>(() => {
    const stored = localStorage.getItem('budgetData');
    return stored ? JSON.parse(stored) : defaultBudgetData;
  });

  const [investments, setInvestments] = useState<Investment[]>(() => {
    const stored = localStorage.getItem('investments');
    return stored ? JSON.parse(stored) : defaultInvestments;
  });

  const setBudgetData = useCallback((data: Partial<BudgetData>) => {
    setBudgetDataState(prev => {
      const updated = { ...prev, ...data };
      // Auto-calculate savings
      updated.savingsAmount = Math.max(0, updated.monthlySalary - updated.spendingLimit);
      localStorage.setItem('budgetData', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const addBudgetExpense = useCallback((expense: Omit<BudgetExpense, 'id'>) => {
    setBudgetDataState(prev => {
      const newExpense: BudgetExpense = {
        ...expense,
        id: Date.now().toString(),
      };
      const updated = {
        ...prev,
        expenses: [...prev.expenses, newExpense],
      };
      localStorage.setItem('budgetData', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const updateInvestment = useCallback((id: string, amount: number) => {
    setInvestments(prev => {
      const updated = prev.map(inv => 
        inv.id === id ? { ...inv, amount } : inv
      );
      localStorage.setItem('investments', JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Stats calculated from budget data
  const stats = useMemo<DashboardStats>(() => {
    const totalBudget = budgetData.monthlySalary;
    const totalSpent = budgetData.expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const totalSaved = budgetData.savingsAmount;
    return { totalBudget, totalSpent, totalSaved };
  }, [budgetData]);

  // Investment allocation comes from savings only
  const totalAvailableForInvestment = stats.totalSaved;
  const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0);

  return (
    <ExpenseContext.Provider value={{
      budgetData,
      setBudgetData,
      addBudgetExpense,
      investments,
      updateInvestment,
      stats,
      totalAvailableForInvestment,
      totalInvested,
    }}>
      {children}
    </ExpenseContext.Provider>
  );
};
