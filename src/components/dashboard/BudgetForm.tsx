import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, PiggyBank, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useExpenses } from '@/contexts/ExpenseContext';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

const BudgetForm: React.FC = () => {
  const { budgetData, setBudgetData, addBudgetExpense } = useExpenses();
  const { toast } = useToast();
  const [isVisible, setIsVisible] = useState(true);

  // Local state synced with context
  const [monthlySalary, setMonthlySalary] = useState(budgetData.monthlySalary.toString() || '');
  const [spendingLimit, setSpendingLimit] = useState(budgetData.spendingLimit.toString() || '');
  const [purpose, setPurpose] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');
  const [expenseDescription, setExpenseDescription] = useState('');

  // Update context when values change
  useEffect(() => {
    const salary = parseFloat(monthlySalary) || 0;
    const spending = parseFloat(spendingLimit) || 0;
    setBudgetData({
      monthlySalary: salary,
      spendingLimit: spending,
    });
  }, [monthlySalary, spendingLimit, setBudgetData]);

  const savingsAmount = budgetData.savingsAmount;
  const totalExpenses = budgetData.expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const remainingBudget = (parseFloat(spendingLimit) || 0) - totalExpenses;

  const handleAddExpense = () => {
    if (!expenseAmount || !expenseDescription) {
      toast({
        title: 'Missing fields',
        description: 'Please enter amount and description.',
        variant: 'destructive',
      });
      return;
    }

    const amount = parseFloat(expenseAmount);
    if (amount > remainingBudget && remainingBudget > 0) {
      toast({
        title: '⚠️ Over budget!',
        description: 'This expense exceeds your remaining budget.',
        variant: 'destructive',
      });
    }

    const now = new Date();
    addBudgetExpense({
      amount,
      purpose: expenseDescription,
      time: format(now, 'hh:mm a'),
      day: format(now, 'EEE'),
      date: format(now, 'yyyy-MM-dd'),
    });

    setExpenseAmount('');
    setExpenseDescription('');

    toast({
      title: 'Expense added! 💰',
      description: `₹${amount.toLocaleString('en-IN')} for ${expenseDescription}`,
    });
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-2xl mx-auto"
    >
      <Card className="relative shadow-2xl border-0 overflow-hidden">
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-4 right-4 text-destructive hover:text-destructive/80 transition-colors z-10"
        >
          <X className="w-6 h-6" />
        </button>

        <CardHeader className="pb-4">
          <CardTitle className="text-primary text-xl font-bold">Monthly Salary</CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Monthly Salary Input */}
          <div className="space-y-2">
            <div className="flex items-center gap-1 text-primary font-semibold">
              <span className="text-lg">₹</span>
            </div>
            <Input
              type="number"
              placeholder="e.g. 50000"
              value={monthlySalary}
              onChange={(e) => setMonthlySalary(e.target.value)}
              className="text-base h-12"
            />
          </div>

          {/* Spending Limit and Savings Row */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-primary font-semibold flex items-center gap-2">
                Spending Limit
              </label>
              <div className="relative">
                <ShoppingCart className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="number"
                  placeholder="e.g. 35000"
                  value={spendingLimit}
                  onChange={(e) => setSpendingLimit(e.target.value)}
                  className="pl-10 h-12"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-primary font-semibold flex items-center gap-2">
                Savings & Investments
              </label>
              <div className="relative">
                <PiggyBank className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <div className="h-12 pl-10 pr-4 rounded-lg border-2 border-input bg-secondary/30 flex items-center text-base font-medium text-foreground">
                  ₹{formatCurrency(savingsAmount)}
                </div>
              </div>
            </div>
          </div>

          {/* Purpose */}
          <div className="space-y-2">
            <label className="text-primary font-semibold">Purpose</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xl">📋</span>
              <Input
                type="text"
                placeholder="e.g. groceries, shopping, bill"
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                className="pl-10 h-12"
              />
            </div>
          </div>

          {/* Add Expense Section */}
          <div className="space-y-2">
            <label className="text-primary font-semibold">Add Expense</label>
            <div className="grid grid-cols-2 gap-3">
              <Input
                type="number"
                placeholder="Amount (₹)"
                value={expenseAmount}
                onChange={(e) => setExpenseAmount(e.target.value)}
                className="h-11"
              />
              <Input
                type="text"
                placeholder="Description"
                value={expenseDescription}
                onChange={(e) => setExpenseDescription(e.target.value)}
                className="h-11"
              />
            </div>
          </div>

          {/* Add Expense Button */}
          <Button
            onClick={handleAddExpense}
            variant="accent"
            size="lg"
            className="w-full h-14 text-lg font-bold rounded-xl"
          >
            Add Expense
          </Button>

          {/* Helper text */}
          <p className="text-center text-sm text-muted-foreground">
            Enter your salary and spending limit to see your budget summary.
          </p>

          {/* Expense Table */}
          <AnimatePresence>
            {budgetData.expenses.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="rounded-xl overflow-hidden border border-border mt-4">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-primary/5">
                        <th className="px-4 py-3 text-left text-primary font-bold">Amount</th>
                        <th className="px-4 py-3 text-left text-primary font-bold">Purpose</th>
                        <th className="px-4 py-3 text-center text-primary font-bold">Time</th>
                        <th className="px-4 py-3 text-center text-primary font-bold">Day</th>
                      </tr>
                    </thead>
                    <tbody>
                      {budgetData.expenses.map((expense, index) => (
                        <motion.tr
                          key={expense.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="border-t border-border hover:bg-secondary/30 transition-colors"
                        >
                          <td className="px-4 py-3 font-medium">
                            ₹{expense.amount.toLocaleString('en-IN')}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground">
                            {expense.purpose}
                          </td>
                          <td className="px-4 py-3 text-center text-muted-foreground">
                            {expense.time}
                          </td>
                          <td className="px-4 py-3 text-center text-muted-foreground">
                            {expense.day}
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>

                  {/* Summary row */}
                  <div className="bg-primary/5 px-4 py-3 flex justify-between items-center border-t border-border">
                    <span className="font-semibold text-primary">Total Expenses</span>
                    <span className="font-bold text-lg">₹{totalExpenses.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Remaining budget indicator */}
                {spendingLimit && (
                  <div className={`mt-3 p-3 rounded-lg flex items-center justify-between ${
                    remainingBudget >= 0 
                      ? 'bg-success/10 border border-success/20' 
                      : 'bg-destructive/10 border border-destructive/20'
                  }`}>
                    <span className={remainingBudget >= 0 ? 'text-success' : 'text-destructive'}>
                      {remainingBudget >= 0 ? 'Remaining Budget' : 'Over Budget'}
                    </span>
                    <span className={`font-bold ${remainingBudget >= 0 ? 'text-success' : 'text-destructive'}`}>
                      ₹{Math.abs(remainingBudget).toLocaleString('en-IN')}
                    </span>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default BudgetForm;
