import React from 'react';
import MarketOverview from './MarketOverview';
import WatchList from './WatchList';

export default function TradingInterface() {
  return (
    <div className="space-y-6 pb-20 lg:pb-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Trading</h2>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Live market data
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        <div className="xl:col-span-3">
          <MarketOverview />
        </div>
        <div>
          <WatchList />
        </div>
      </div>
    </div>
  );
}