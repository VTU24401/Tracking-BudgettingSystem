import React from 'react';
import { motion } from 'framer-motion';
import { Wallet, PiggyBank, BarChart3 } from 'lucide-react';

export type TabType = 'budget' | 'savings' | 'graphs';

interface TabNavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const tabs = [
  { id: 'budget' as TabType, label: 'Budget', icon: Wallet },
  { id: 'savings' as TabType, label: 'Savings & Investment', icon: PiggyBank },
  { id: 'graphs' as TabType, label: 'Graphs', icon: BarChart3 },
];

const TabNavigation: React.FC<TabNavigationProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="flex flex-wrap gap-2 p-1.5 bg-secondary/50 rounded-xl">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`relative flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
            activeTab === tab.id
              ? 'text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          {activeTab === tab.id && (
            <motion.div
              layoutId="activeTab"
              className="absolute inset-0 gradient-primary rounded-lg shadow-md"
              transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
            />
          )}
          <span className="relative z-10 flex items-center gap-2">
            <tab.icon className="w-4 h-4" />
            <span className="hidden sm:inline">{tab.label}</span>
          </span>
        </button>
      ))}
    </div>
  );
};

export default TabNavigation;
