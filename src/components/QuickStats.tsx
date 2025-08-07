import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Activity } from 'lucide-react';
import { useTrading } from '../contexts/TradingContext';

export default function QuickStats() {
  const { state } = useTrading();

  const stats = [
    {
      label: 'Total Balance',
      value: state.totalValue,
      format: 'currency',
      icon: DollarSign,
      color: 'blue',
    },
    {
      label: 'Total P&L',
      value: state.totalPnL,
      format: 'currency',
      icon: state.totalPnL >= 0 ? TrendingUp : TrendingDown,
      color: state.totalPnL >= 0 ? 'green' : 'red',
    },
    {
      label: 'Active Positions',
      value: state.positions.length,
      format: 'number',
      icon: Activity,
      color: 'purple',
    },
    {
      label: 'Total Trades',
      value: state.trades.length,
      format: 'number',
      icon: Activity,
      color: 'orange',
    },
  ];

  const formatValue = (value: number, format: string) => {
    if (format === 'currency') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      }).format(value);
    }
    return value.toString();
  };

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
      green: 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400',
      red: 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400',
      purple: 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400',
      orange: 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400',
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 p-4 lg:p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {stat.label}
                </p>
                <p className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mt-1">
                  {formatValue(stat.value, stat.format)}
                </p>
              </div>
              <div className={`p-2 lg:p-3 rounded-lg ${getColorClasses(stat.color)}`}>
                <Icon className="w-5 h-5 lg:w-6 lg:h-6" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}