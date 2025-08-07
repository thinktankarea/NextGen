import React from 'react';
import { TrendingUp, TrendingDown, X } from 'lucide-react';
import { useTrading } from '../contexts/TradingContext';
import { format } from 'date-fns';

export default function PositionsTable() {
  const { state, executeTrade } = useTrading();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  const handleClosePosition = (position: any) => {
    executeTrade(position.assetId, 'sell', position.quantity);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Open Positions
        </h3>
      </div>
      
      <div className="p-6">
        {state.positions.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <Activity className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No open positions</p>
            <p className="text-sm">Start trading to see your positions here</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
                  <th className="pb-3">Asset</th>
                  <th className="pb-3">Qty</th>
                  <th className="pb-3">Entry</th>
                  <th className="pb-3">Current</th>
                  <th className="pb-3">P&L</th>
                  <th className="pb-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {state.positions.map((position) => (
                  <tr key={position.id} className="text-sm">
                    <td className="py-4">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {position.symbol}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {format(new Date(position.timestamp), 'MMM dd, HH:mm')}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 text-gray-900 dark:text-white">
                      {position.quantity.toFixed(2)}
                    </td>
                    <td className="py-4 text-gray-900 dark:text-white">
                      {formatCurrency(position.entryPrice)}
                    </td>
                    <td className="py-4 text-gray-900 dark:text-white">
                      {formatCurrency(position.currentPrice)}
                    </td>
                    <td className="py-4">
                      <div className={`flex items-center space-x-1 ${
                        position.pnl >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {position.pnl >= 0 ? (
                          <TrendingUp className="w-4 h-4" />
                        ) : (
                          <TrendingDown className="w-4 h-4" />
                        )}
                        <div>
                          <p className="font-medium">
                            {formatCurrency(position.pnl)}
                          </p>
                          <p className="text-xs">
                            ({position.pnlPercent.toFixed(2)}%)
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4">
                      <button
                        onClick={() => handleClosePosition(position)}
                        className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                        title="Close Position"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}