import React from 'react';
import { Trophy, Medal, Award, TrendingUp } from 'lucide-react';

interface LeaderboardEntry {
  id: string;
  username: string;
  totalValue: number;
  totalPnL: number;
  pnlPercent: number;
  trades: number;
  winRate: number;
}

const mockLeaderboard: LeaderboardEntry[] = [
  {
    id: '1',
    username: 'TraderPro',
    totalValue: 15420.50,
    totalPnL: 5420.50,
    pnlPercent: 54.21,
    trades: 145,
    winRate: 78.5,
  },
  {
    id: '2', 
    username: 'CryptoKing',
    totalValue: 13850.25,
    totalPnL: 3850.25,
    pnlPercent: 38.50,
    trades: 98,
    winRate: 72.4,
  },
  {
    id: '3',
    username: 'StockGuru',
    totalValue: 12675.80,
    totalPnL: 2675.80,
    pnlPercent: 26.76,
    trades: 187,
    winRate: 69.5,
  },
  {
    id: '4',
    username: 'ForexMaster',
    totalValue: 11890.45,
    totalPnL: 1890.45,
    pnlPercent: 18.90,
    trades: 234,
    winRate: 65.8,
  },
  {
    id: '5',
    username: 'DayTrader',
    totalValue: 10950.30,
    totalPnL: 950.30,
    pnlPercent: 9.50,
    trades: 312,
    winRate: 58.7,
  },
];

export default function Leaderboard() {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-5 h-5 text-yellow-500" />;
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />;
      case 3:
        return <Award className="w-5 h-5 text-amber-600" />;
      default:
        return <span className="w-5 h-5 flex items-center justify-center text-sm font-bold text-gray-500">#{rank}</span>;
    }
  };

  return (
    <div className="space-y-6 pb-20 lg:pb-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Leaderboard</h2>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Top performing traders
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {mockLeaderboard.slice(0, 3).map((entry, index) => (
          <div
            key={entry.id}
            className={`bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border-2 ${
              index === 0
                ? 'border-yellow-200 dark:border-yellow-800 bg-gradient-to-br from-yellow-50 to-white dark:from-yellow-900/10 dark:to-gray-800'
                : index === 1
                ? 'border-gray-200 dark:border-gray-600'
                : 'border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-white dark:from-amber-900/10 dark:to-gray-800'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                {getRankIcon(index + 1)}
                <span className="font-bold text-lg text-gray-900 dark:text-white">
                  {entry.username}
                </span>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500 dark:text-gray-400">Portfolio Value</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">
                  {formatCurrency(entry.totalValue)}
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-500 dark:text-gray-400">Total P&L</p>
                <p className={`font-semibold ${
                  entry.totalPnL >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {formatCurrency(entry.totalPnL)}
                </p>
              </div>
              <div>
                <p className="text-gray-500 dark:text-gray-400">Return</p>
                <p className={`font-semibold ${
                  entry.pnlPercent >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  +{entry.pnlPercent.toFixed(1)}%
                </p>
              </div>
              <div>
                <p className="text-gray-500 dark:text-gray-400">Trades</p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {entry.trades}
                </p>
              </div>
              <div>
                <p className="text-gray-500 dark:text-gray-400">Win Rate</p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {entry.winRate.toFixed(1)}%
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Full Leaderboard
          </h3>
        </div>
        
        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
                  <th className="pb-3">Rank</th>
                  <th className="pb-3">Trader</th>
                  <th className="pb-3">Portfolio Value</th>
                  <th className="pb-3">Total P&L</th>
                  <th className="pb-3">Return %</th>
                  <th className="pb-3">Trades</th>
                  <th className="pb-3">Win Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {mockLeaderboard.map((entry, index) => (
                  <tr key={entry.id} className="text-sm hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="py-4">
                      <div className="flex items-center space-x-2">
                        {getRankIcon(index + 1)}
                      </div>
                    </td>
                    <td className="py-4">
                      <p className="font-medium text-gray-900 dark:text-white">
                        {entry.username}
                      </p>
                    </td>
                    <td className="py-4 text-gray-900 dark:text-white font-medium">
                      {formatCurrency(entry.totalValue)}
                    </td>
                    <td className="py-4">
                      <span className={`font-medium ${
                        entry.totalPnL >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {formatCurrency(entry.totalPnL)}
                      </span>
                    </td>
                    <td className="py-4">
                      <div className={`flex items-center space-x-1 ${
                        entry.pnlPercent >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        <TrendingUp className="w-4 h-4" />
                        <span className="font-medium">
                          +{entry.pnlPercent.toFixed(1)}%
                        </span>
                      </div>
                    </td>
                    <td className="py-4 text-gray-900 dark:text-white">
                      {entry.trades}
                    </td>
                    <td className="py-4 text-gray-900 dark:text-white">
                      {entry.winRate.toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}