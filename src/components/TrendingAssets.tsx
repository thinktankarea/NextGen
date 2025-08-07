import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { useTrading } from '../contexts/TradingContext';

export default function TrendingAssets() {
  const { state } = useTrading();

  const sortedAssets = [...state.assets]
    .sort((a, b) => Math.abs(b.changePercent) - Math.abs(a.changePercent))
    .slice(0, 5);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h3 className="font-semibold text-gray-900 dark:text-white">Trending Assets</h3>
      </div>
      <div className="p-4">
        <div className="space-y-3">
          {sortedAssets.map((asset, index) => {
            const isPositive = asset.changePercent >= 0;
            return (
              <div key={asset.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-gray-400 dark:text-gray-500 w-4">
                    #{index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white text-sm">
                      {asset.symbol}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                      {asset.name.length > 20 ? `${asset.name.substring(0, 20)}...` : asset.name}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    ${asset.price.toFixed(2)}
                  </p>
                  <div className={`flex items-center space-x-1 text-xs ${
                    isPositive ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {isPositive ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    <span>
                      {isPositive ? '+' : ''}{asset.changePercent.toFixed(2)}%
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}