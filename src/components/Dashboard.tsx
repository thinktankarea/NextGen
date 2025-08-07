import React from 'react';
import { useTrading } from '../contexts/TradingContext';
import MarketOverview from './MarketOverview';
import QuickStats from './QuickStats';
import RecentTrades from './RecentTrades';
import TrendingAssets from './TrendingAssets';

export default function Dashboard() {
  const { state } = useTrading();

  return (
    <div className="space-y-6 pb-20 lg:pb-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h2>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Last updated: {new Date().toLocaleTimeString()}
        </div>
      </div>

      <QuickStats />
      
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <MarketOverview />
        </div>
        <div className="space-y-6">
          <TrendingAssets />
          <RecentTrades />
        </div>
      </div>
    </div>
  );
}