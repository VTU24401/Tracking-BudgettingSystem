import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, AlertCircle, CheckCircle, Sparkles, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useExpenses } from '@/contexts/ExpenseContext';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

const investmentIcons: Record<string, string> = {
  'mutual-funds': '📈',
  'fixed-deposit': '🏦',
  'gold': '🥇',
  'emergency-fund': '🆘',
  'others': '📦',
};

const InvestmentSection: React.FC = () => {
  const { investments, updateInvestment, totalAvailableForInvestment, totalInvested } = useExpenses();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const remainingBalance = useMemo(() => {
    return totalAvailableForInvestment - totalInvested;
  }, [totalAvailableForInvestment, totalInvested]);

  const isFullyAllocated = remainingBalance === 0 && totalAvailableForInvestment > 0;
  const hasOverAllocated = remainingBalance < 0;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleAISuggest = async () => {
    if (totalAvailableForInvestment <= 0) {
      toast({
        title: 'No savings available',
        description: 'Please set your budget first to get AI suggestions.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('suggest-investments', {
        body: { savingsAmount: totalAvailableForInvestment },
      });

      if (error) {
        throw error;
      }

      if (data.error) {
        throw new Error(data.error);
      }

      const suggestions = data.suggestions;
      
      // Apply AI suggestions to investments
      investments.forEach((inv) => {
        const suggestedAmount = suggestions[inv.category] || 0;
        updateInvestment(inv.id, suggestedAmount);
      });

      toast({
        title: '✨ AI Suggestions Applied!',
        description: 'Investment allocation has been optimized based on your savings.',
      });
    } catch (error) {
      console.error('AI suggestion error:', error);
      toast({
        title: 'Failed to get suggestions',
        description: error instanceof Error ? error.message : 'Please try again later.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent" />
              Savings & Investment
            </CardTitle>
            <CardDescription>
              Allocate your savings (₹{formatCurrency(totalAvailableForInvestment)}) across investment categories
            </CardDescription>
          </div>
          <Button
            onClick={handleAISuggest}
            disabled={isLoading || totalAvailableForInvestment <= 0}
            className="gap-2"
            variant="accent"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            AI Suggest
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Balance Overview */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-success/10 border border-success/20">
            <p className="text-xs font-medium text-success mb-1">Available to Invest</p>
            <p className="text-xl font-bold text-success">{formatCurrency(totalAvailableForInvestment)}</p>
          </div>
          <div className={`p-4 rounded-lg ${
            hasOverAllocated 
              ? 'bg-destructive/10 border border-destructive/20' 
              : isFullyAllocated 
                ? 'bg-accent/10 border border-accent/20'
                : 'bg-muted border border-border'
          }`}>
            <p className={`text-xs font-medium mb-1 ${
              hasOverAllocated ? 'text-destructive' : isFullyAllocated ? 'text-accent' : 'text-muted-foreground'
            }`}>
              Remaining Balance
            </p>
            <p className={`text-xl font-bold ${
              hasOverAllocated ? 'text-destructive' : isFullyAllocated ? 'text-accent' : 'text-foreground'
            }`}>
              {formatCurrency(Math.abs(remainingBalance))}
              {hasOverAllocated && ' over'}
            </p>
          </div>
        </div>

        {/* Investment Categories */}
        <div className="space-y-3">
          {investments.map((investment, index) => (
            <motion.div
              key={investment.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
            >
              <span className="text-2xl">{investmentIcons[investment.category]}</span>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">{investment.label}</p>
              </div>
              <div className="relative w-32">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">₹</span>
                <Input
                  type="number"
                  value={investment.amount || ''}
                  onChange={(e) => updateInvestment(investment.id, parseFloat(e.target.value) || 0)}
                  className="pl-7 text-right h-9"
                  placeholder="0"
                  min="0"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Status Messages */}
        <AnimatePresence>
          {totalAvailableForInvestment > 0 && !isFullyAllocated && !hasOverAllocated && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center gap-3 p-4 rounded-lg bg-warning/10 border border-warning/20"
            >
              <AlertCircle className="w-5 h-5 text-warning flex-shrink-0" />
              <p className="text-sm text-warning">
                Please allocate the full saving amount. Try clicking "AI Suggest" for smart recommendations!
              </p>
            </motion.div>
          )}
          
          {isFullyAllocated && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center gap-3 p-4 rounded-lg bg-success/10 border border-success/20"
            >
              <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
              <p className="text-sm text-success font-medium">
                Great! All savings have been allocated.
              </p>
            </motion.div>
          )}

          {hasOverAllocated && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center gap-3 p-4 rounded-lg bg-destructive/10 border border-destructive/20"
            >
              <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0" />
              <p className="text-sm text-destructive">
                You've allocated more than available. Please adjust.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {totalAvailableForInvestment === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <p>No savings available yet.</p>
            <p className="text-sm">Set your salary and spending limit in Budget section!</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default InvestmentSection;
