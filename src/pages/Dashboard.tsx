import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/dashboard/Navbar';
import StatsCards from '@/components/dashboard/StatsCards';
import TabNavigation, { TabType } from '@/components/dashboard/TabNavigation';
import BudgetForm from '@/components/dashboard/BudgetForm';
import InvestmentSection from '@/components/dashboard/InvestmentSection';
import ExpenseCharts from '@/components/dashboard/ExpenseCharts';
import { ExpenseProvider } from '@/contexts/ExpenseContext';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('budget');

  const tabContent: Record<TabType, React.ReactNode> = {
    budget: <BudgetForm />,
    savings: <InvestmentSection />,
    graphs: <ExpenseCharts />,
  };

  return (
    <ExpenseProvider>
      <div className="min-h-screen bg-background">
        <Navbar />
        
        <main className="container mx-auto px-4 py-8 space-y-8">
          {/* Stats Cards */}
          <StatsCards />

          {/* Tab Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
          </motion.div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {tabContent[activeTab]}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </ExpenseProvider>
  );
};

export default Dashboard;
