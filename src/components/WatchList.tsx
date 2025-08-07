import React, { useState } from 'react';
import { Star, Plus } from 'lucide-react';
import { useTrading } from '../contexts/TradingContext';

export default function WatchList() {
  const { state } = useTrading();
  const [watchedAssets, setWatchedAssets] = useState<string[]>([
    'stock-0', 'crypto-0', 'forex-0' // Default watched assets
  ]);

  const toggleWatchList = (assetId: string) => {
    setWatchedAssets(prev => 
      prev.includes(assetId)
        ? prev.filter(id => id !== assetId)
        : [...prev, assetId]
    );
  };

  const watchedAssetsData = state.assets.filter(asset => 
    watchedAssets.includes(asset.id)
  );

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900 dark:text-white">Watch List</h3>
          <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
            <Plus className="w-4 h-4 text-gray-500" />
          </button>
        </div>
      </div>
      
      <div className="p-4">
        {watchedAssetsData.length === 0 ? (
          <div className="text-center py-6 text-gray-500 dark:text-gray-400">
            <Star className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>No assets in watch list</p>
            <p className="text-xs">Add assets to track them</p>
          </div>
        ) : (
          <div className="space-y-3">
            {watchedAssetsData.map((asset) => {
              const isPositive = asset.changePercent >= 0;
              return (
                <div key={asset.id} className="flex items-center justify-between p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => toggleWatchList(asset.id)}
                      className="text-yellow-500 hover:text-yellow-600"
                    >
                      <Star className="w-4 h-4 fill-current" />
                    </button>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white text-sm">
                        {asset.symbol}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {asset.type.toUpperCase()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      ${asset.price.toFixed(2)}
                    </p>
                    <p className={`text-xs ${
                      isPositive ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {isPositive ? '+' : ''}{asset.changePercent.toFixed(2)}%
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}