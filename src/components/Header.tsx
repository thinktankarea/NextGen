import React from 'react';
import { Sun, Moon, HelpCircle } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useTrading } from '../contexts/TradingContext';
import { useTutorial } from '../contexts/TutorialContext';

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { state } = useTrading();
  const { startTutorial } = useTutorial();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  const formatPercent = (value: number) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8" data-tutorial="welcome">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">TS</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                TradeSim Pro
              </h1>
            </div>
            
            <div className="hidden lg:flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <span className="text-gray-500 dark:text-gray-400">Balance:</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {formatCurrency(state.balance)}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-gray-500 dark:text-gray-400">Total Value:</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {formatCurrency(state.totalValue)}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-gray-500 dark:text-gray-400">P&L:</span>
                <span className={`font-semibold ${
                  state.totalPnL >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {formatCurrency(state.totalPnL)} ({formatPercent(state.totalPnLPercent)})
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={startTutorial}
              className="p-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white transition-colors duration-200 tooltip"
              title="Start Tutorial"
            >
              <HelpCircle className="w-5 h-5" />
            </button>
            
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              ) : (
                <Sun className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Portfolio Summary */}
        <div className="lg:hidden mt-4 grid grid-cols-2 gap-4 text-sm">
          <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
            <div className="text-gray-500 dark:text-gray-400">Balance</div>
            <div className="font-semibold text-gray-900 dark:text-white">
              {formatCurrency(state.balance)}
            </div>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
            <div className="text-gray-500 dark:text-gray-400">Total P&L</div>
            <div className={`font-semibold ${
              state.totalPnL >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {formatCurrency(state.totalPnL)}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}