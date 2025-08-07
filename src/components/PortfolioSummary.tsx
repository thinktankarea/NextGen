import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Activity } from 'lucide-react';
import { useTrading } from '../contexts/TradingContext';

export default function PortfolioSummary() {
  const { state } = useTrading();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  const formatPercent = (value: number) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
  };

  const positionValue = state.positions.reduce((sum, pos) => 
    sum + (pos.currentPrice * pos.quantity), 0
  );

  const stats = [
    {
      label: 'Account Balance',
      value: formatCurrency(state.balance),
      icon: DollarSign,
      color: 'blue',
    },
    {
      label: 'Position Value',
      value: formatCurrency(positionValue),
      icon: Activity,
      color: 'purple',
    },
    {
      label: 'Total Portfolio',
      value: formatCurrency(state.totalValue),
      icon: TrendingUp,
      color: 'green',
    },
    {
      label: 'Total P&L',
      value: `${formatCurrency(state.totalPnL)} (${formatPercent(state.totalPnLPercent)})`,
      icon: state.totalPnL >= 0 ? TrendingUp : TrendingDown,
      color: state.totalPnL >= 0 ? 'green' : 'red',
    },
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
      green: 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400',
      red: 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400',
      purple: 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400',
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {stat.label}
                </p>
                <p className="text-xl font-bold text-gray-900 dark:text-white mt-1">
                  {stat.value}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${getColorClasses(stat.color)}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}