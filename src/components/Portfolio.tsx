import React from 'react';
import { useTrading } from '../contexts/TradingContext';
import PositionsTable from './PositionsTable';
import TradeHistory from './TradeHistory';
import PortfolioSummary from './PortfolioSummary';

export default function Portfolio() {
  const { state } = useTrading();

  return (
    <div className="space-y-6 pb-20 lg:pb-6" data-tutorial="portfolio">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Portfolio</h2>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          {state.positions.length} active position{state.positions.length !== 1 ? 's' : ''}
        </div>
      </div>

      <PortfolioSummary />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PositionsTable />
        <TradeHistory />
      </div>
    </div>
  );
}