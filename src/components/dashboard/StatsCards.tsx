import React from 'react';
import { motion } from 'framer-motion';
import { Wallet, TrendingDown, PiggyBank } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useExpenses } from '@/contexts/ExpenseContext';

const StatsCards: React.FC = () => {
  const { stats } = useExpenses();

  const cards = [
    {
      title: 'Total Budget',
      value: stats.totalBudget,
      icon: Wallet,
      gradient: 'gradient-primary',
      delay: 0,
    },
    {
      title: 'Total Spent',
      value: stats.totalSpent,
      icon: TrendingDown,
      gradient: 'bg-destructive',
      delay: 0.1,
    },
    {
      title: 'Total Saved',
      value: stats.totalSaved,
      icon: PiggyBank,
      gradient: 'gradient-accent',
      delay: 0.2,
    },
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: card.delay, duration: 0.5 }}
        >
          <Card className="relative overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">{card.title}</p>
                  <motion.p
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: card.delay + 0.2, type: 'spring' }}
                    className="text-2xl lg:text-3xl font-bold text-foreground"
                  >
                    {formatCurrency(card.value)}
                  </motion.p>
                </div>
                <div className={`w-12 h-12 rounded-xl ${card.gradient} flex items-center justify-center shadow-lg`}>
                  <card.icon className="w-6 h-6 text-primary-foreground" />
                </div>
              </div>
              
              {/* Decorative element */}
              <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-gradient-to-br from-primary/5 to-transparent" />
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};

export default StatsCards;
