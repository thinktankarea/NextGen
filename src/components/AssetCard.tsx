import React, { useState } from 'react';
import { TrendingUp, TrendingDown, BarChart3 } from 'lucide-react';
import { Asset } from '../contexts/TradingContext';
import TradingModal from './TradingModal';

interface AssetCardProps {
  asset: Asset;
}

export default function AssetCard({ asset }: AssetCardProps) {
  const [showTradingModal, setShowTradingModal] = useState(false);

  const isPositive = asset.changePercent >= 0;

  const formatPrice = (price: number) => {
    if (asset.type === 'forex') {
      return price.toFixed(4);
    }
    return price.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const formatVolume = (volume: number) => {
    if (volume >= 1000000) {
      return `${(volume / 1000000).toFixed(1)}M`;
    }
    if (volume >= 1000) {
      return `${(volume / 1000).toFixed(1)}K`;
    }
    return volume.toString();
  };

  const formatMarketCap = (marketCap?: number) => {
    if (!marketCap) return 'N/A';
    if (marketCap >= 1000000000) {
      return `$${(marketCap / 1000000000).toFixed(1)}B`;
    }
    if (marketCap >= 1000000) {
      return `$${(marketCap / 1000000).toFixed(1)}M`;
    }
    return `$${marketCap.toLocaleString()}`;
  };

  const getTypeColor = (type: string) => {
    const colors = {
      stock: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
      crypto: 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300',
      forex: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
      commodity: 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300',
    };
    return colors[type as keyof typeof colors] || colors.stock;
  };

  return (
    <>
      <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer group">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold text-gray-700 dark:text-gray-300">
                  {asset.symbol.charAt(0)}
                </span>
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    {asset.symbol}
                  </h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(asset.type)}`}>
                    {asset.type.toUpperCase()}
                  </span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {asset.name}
                </p>
              </div>
            </div>
          </div>

          <div className="text-right">
            <div className="flex items-center space-x-2">
              <div>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  ${formatPrice(asset.price)}
                </p>
                <div className={`flex items-center space-x-1 text-sm ${
                  isPositive ? 'text-green-600' : 'text-red-600'
                }`}>
                  {isPositive ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  <span>
                    {isPositive ? '+' : ''}{asset.changePercent.toFixed(2)}%
                  </span>
                </div>
              </div>
              <button
                onClick={() => setShowTradingModal(true)}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg"
                data-tutorial="trading"
              >
                <BarChart3 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-gray-500 dark:text-gray-400">Volume</p>
            <p className="font-medium text-gray-900 dark:text-white">
              {formatVolume(asset.volume)}
            </p>
          </div>
          <div>
            <p className="text-gray-500 dark:text-gray-400">24h High</p>
            <p className="font-medium text-gray-900 dark:text-white">
              ${asset.high24h.toFixed(2)}
            </p>
          </div>
          <div>
            <p className="text-gray-500 dark:text-gray-400">24h Low</p>
            <p className="font-medium text-gray-900 dark:text-white">
              ${asset.low24h.toFixed(2)}
            </p>
          </div>
        </div>

        {asset.marketCap && (
          <div className="mt-2 text-sm">
            <span className="text-gray-500 dark:text-gray-400">Market Cap: </span>
            <span className="font-medium text-gray-900 dark:text-white">
              {formatMarketCap(asset.marketCap)}
            </span>
          </div>
        )}
      </div>

      <TradingModal
        asset={asset}
        isOpen={showTradingModal}
        onClose={() => setShowTradingModal(false)}
      />
    </>
  );
}