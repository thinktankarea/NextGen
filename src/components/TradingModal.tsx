import React, { useState } from 'react';
import { X, TrendingUp, TrendingDown, Info } from 'lucide-react';
import { Asset, useTrading } from '../contexts/TradingContext';
import PriceChart from './PriceChart';
import toast from 'react-hot-toast';

interface TradingModalProps {
  asset: Asset;
  isOpen: boolean;
  onClose: () => void;
}

export default function TradingModal({ asset, isOpen, onClose }: TradingModalProps) {
  const { state, executeTrade } = useTrading();
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');
  const [quantity, setQuantity] = useState<string>('1');
  const [showRiskWarning, setShowRiskWarning] = useState(false);

  if (!isOpen) return null;

  const numQuantity = Number(quantity) || 0;
  const tradeValue = numQuantity * asset.price;
  const fee = tradeValue * 0.001; // 0.1% trading fee
  const totalCost = tradeType === 'buy' ? tradeValue + fee : tradeValue - fee;

  const existingPosition = state.positions.find(p => p.assetId === asset.id);
  const canSell = existingPosition && existingPosition.quantity >= numQuantity;
  const canBuy = state.balance >= totalCost;

  const handleTrade = () => {
    if (tradeType === 'buy' && !canBuy) {
      toast.error('Insufficient balance for this trade');
      return;
    }

    if (tradeType === 'sell' && !canSell) {
      toast.error('Insufficient position to sell');
      return;
    }

    if (numQuantity <= 0) {
      toast.error('Please enter a valid quantity');
      return;
    }

    executeTrade(asset.id, tradeType, numQuantity);
    toast.success(`${tradeType === 'buy' ? 'Bought' : 'Sold'} ${numQuantity} ${asset.symbol}`);
    onClose();
    setQuantity('1');
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-full flex items-center justify-center">
              <span className="text-lg font-bold text-gray-700 dark:text-gray-300">
                {asset.symbol.charAt(0)}
              </span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {asset.symbol}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {asset.name}
              </p>
            </div>
          </div>
          
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Chart Section */}
            <div className="space-y-4">
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Price Chart</h3>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      ${asset.price.toFixed(asset.type === 'forex' ? 4 : 2)}
                    </p>
                    <div className={`flex items-center space-x-1 text-sm ${
                      asset.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {asset.changePercent >= 0 ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      <span>
                        {asset.changePercent >= 0 ? '+' : ''}{asset.changePercent.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                </div>
                <PriceChart data={asset.priceHistory} />
              </div>

              {/* Asset Info */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                  <p className="text-gray-500 dark:text-gray-400">24h High</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    ${asset.high24h.toFixed(2)}
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                  <p className="text-gray-500 dark:text-gray-400">24h Low</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    ${asset.low24h.toFixed(2)}
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                  <p className="text-gray-500 dark:text-gray-400">Volume</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {asset.volume.toLocaleString()}
                  </p>
                </div>
                {asset.marketCap && (
                  <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">Market Cap</p>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {asset.marketCap >= 1000000000 
                        ? `$${(asset.marketCap / 1000000000).toFixed(1)}B`
                        : `$${(asset.marketCap / 1000000).toFixed(1)}M`
                      }
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Trading Section */}
            <div className="space-y-4" data-tutorial="risk">
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                  Place Order
                </h3>

                {/* Buy/Sell Toggle */}
                <div className="flex bg-gray-200 dark:bg-gray-600 rounded-lg p-1 mb-4">
                  <button
                    onClick={() => setTradeType('buy')}
                    className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                      tradeType === 'buy'
                        ? 'bg-green-500 text-white'
                        : 'text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100'
                    }`}
                  >
                    Buy
                  </button>
                  <button
                    onClick={() => setTradeType('sell')}
                    className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                      tradeType === 'sell'
                        ? 'bg-red-500 text-white'
                        : 'text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100'
                    }`}
                  >
                    Sell
                  </button>
                </div>

                {/* Quantity Input */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Quantity
                  </label>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    min="0.01"
                    step="0.01"
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter quantity"
                  />
                </div>

                {/* Current Position */}
                {existingPosition && (
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg mb-4">
                    <p className="text-sm text-blue-800 dark:text-blue-300">
                      Current Position: {existingPosition.quantity.toFixed(2)} shares at {formatCurrency(existingPosition.entryPrice)}
                    </p>
                    <p className={`text-sm font-medium ${
                      existingPosition.pnl >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      P&L: {formatCurrency(existingPosition.pnl)} ({existingPosition.pnlPercent.toFixed(2)}%)
                    </p>
                  </div>
                )}

                {/* Order Summary */}
                <div className="bg-gray-100 dark:bg-gray-600 p-4 rounded-lg mb-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Order Value:</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formatCurrency(tradeValue)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Trading Fee (0.1%):</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formatCurrency(fee)}
                    </span>
                  </div>
                  <div className="flex justify-between font-semibold border-t border-gray-300 dark:border-gray-500 pt-2">
                    <span className="text-gray-900 dark:text-white">
                      Total {tradeType === 'buy' ? 'Cost' : 'Proceeds'}:
                    </span>
                    <span className="text-gray-900 dark:text-white">
                      {formatCurrency(totalCost)}
                    </span>
                  </div>
                </div>

                {/* Risk Warning */}
                <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 p-4 rounded-lg mb-4">
                  <div className="flex items-start space-x-2">
                    <Info className="w-5 h-5 text-amber-600 mt-0.5" />
                    <div className="text-sm text-amber-800 dark:text-amber-200">
                      <p className="font-medium">Risk Warning:</p>
                      <p>Trading involves risk. Never invest more than you can afford to lose. This is a simulation with virtual money.</p>
                    </div>
                  </div>
                </div>

                {/* Trade Button */}
                <button
                  onClick={handleTrade}
                  disabled={
                    (tradeType === 'buy' && !canBuy) || 
                    (tradeType === 'sell' && !canSell) || 
                    numQuantity <= 0
                  }
                  className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                    tradeType === 'buy'
                      ? canBuy && numQuantity > 0
                        ? 'bg-green-600 hover:bg-green-700 text-white'
                        : 'bg-gray-300 dark:bg-gray-600 text-gray-500 cursor-not-allowed'
                      : canSell && numQuantity > 0
                        ? 'bg-red-600 hover:bg-red-700 text-white'
                        : 'bg-gray-300 dark:bg-gray-600 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {tradeType === 'buy' 
                    ? !canBuy 
                      ? 'Insufficient Balance' 
                      : `Buy ${asset.symbol}`
                    : !canSell 
                      ? 'Insufficient Position' 
                      : `Sell ${asset.symbol}`
                  }
                </button>

                <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                  Available Balance: {formatCurrency(state.balance)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}