import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { generateMockData, updatePriceData } from '../utils/mockData';

export interface Asset {
  id: string;
  symbol: string;
  name: string;
  type: 'stock' | 'forex' | 'crypto' | 'commodity';
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap?: number;
  high24h: number;
  low24h: number;
  priceHistory: Array<{ time: number; price: number; volume: number }>;
}

export interface Position {
  id: string;
  assetId: string;
  symbol: string;
  type: 'long' | 'short';
  quantity: number;
  entryPrice: number;
  currentPrice: number;
  pnl: number;
  pnlPercent: number;
  timestamp: number;
}

export interface Trade {
  id: string;
  assetId: string;
  symbol: string;
  type: 'buy' | 'sell';
  quantity: number;
  price: number;
  timestamp: number;
  pnl?: number;
}

interface TradingState {
  balance: number;
  totalValue: number;
  totalPnL: number;
  totalPnLPercent: number;
  assets: Asset[];
  positions: Position[];
  trades: Trade[];
  isLoading: boolean;
}

type TradingAction =
  | { type: 'UPDATE_ASSETS'; payload: Asset[] }
  | { type: 'EXECUTE_TRADE'; payload: { assetId: string; type: 'buy' | 'sell'; quantity: number; price: number } }
  | { type: 'UPDATE_POSITIONS' }
  | { type: 'SET_LOADING'; payload: boolean };

const initialState: TradingState = {
  balance: 10000,
  totalValue: 10000,
  totalPnL: 0,
  totalPnLPercent: 0,
  assets: [],
  positions: [],
  trades: [],
  isLoading: true,
};

function tradingReducer(state: TradingState, action: TradingAction): TradingState {
  switch (action.type) {
    case 'UPDATE_ASSETS': {
      const updatedPositions = state.positions.map(position => {
        const asset = action.payload.find(a => a.id === position.assetId);
        if (!asset) return position;
        
        const currentPrice = asset.price;
        const pnl = position.type === 'long' 
          ? (currentPrice - position.entryPrice) * position.quantity
          : (position.entryPrice - currentPrice) * position.quantity;
        const pnlPercent = (pnl / (position.entryPrice * position.quantity)) * 100;

        return {
          ...position,
          currentPrice,
          pnl,
          pnlPercent,
        };
      });

      const totalPositionValue = updatedPositions.reduce((sum, pos) => 
        sum + (pos.currentPrice * pos.quantity), 0
      );
      const totalPnL = updatedPositions.reduce((sum, pos) => sum + pos.pnl, 0);
      const totalValue = state.balance + totalPositionValue;
      const totalPnLPercent = totalValue > 0 ? ((totalValue - 10000) / 10000) * 100 : 0;

      return {
        ...state,
        assets: action.payload,
        positions: updatedPositions,
        totalValue,
        totalPnL,
        totalPnLPercent,
      };
    }

    case 'EXECUTE_TRADE': {
      const { assetId, type, quantity, price } = action.payload;
      const asset = state.assets.find(a => a.id === assetId);
      if (!asset) return state;

      const tradeValue = quantity * price;
      const fee = tradeValue * 0.001; // 0.1% trading fee

      if (type === 'buy' && tradeValue + fee > state.balance) {
        return state; // Insufficient funds
      }

      const newTrade: Trade = {
        id: Date.now().toString(),
        assetId,
        symbol: asset.symbol,
        type,
        quantity,
        price,
        timestamp: Date.now(),
      };

      const existingPosition = state.positions.find(p => p.assetId === assetId);
      let newPositions = [...state.positions];
      let newBalance = state.balance;

      if (type === 'buy') {
        newBalance -= (tradeValue + fee);
        if (existingPosition) {
          const totalQuantity = existingPosition.quantity + quantity;
          const avgPrice = ((existingPosition.entryPrice * existingPosition.quantity) + (price * quantity)) / totalQuantity;
          
          newPositions = newPositions.map(p => 
            p.id === existingPosition.id 
              ? { ...p, quantity: totalQuantity, entryPrice: avgPrice }
              : p
          );
        } else {
          const newPosition: Position = {
            id: Date.now().toString(),
            assetId,
            symbol: asset.symbol,
            type: 'long',
            quantity,
            entryPrice: price,
            currentPrice: price,
            pnl: 0,
            pnlPercent: 0,
            timestamp: Date.now(),
          };
          newPositions.push(newPosition);
        }
      } else { // sell
        if (!existingPosition || existingPosition.quantity < quantity) {
          return state; // Insufficient position
        }

        newBalance += (tradeValue - fee);
        const pnl = (price - existingPosition.entryPrice) * quantity;
        newTrade.pnl = pnl;

        if (existingPosition.quantity === quantity) {
          newPositions = newPositions.filter(p => p.id !== existingPosition.id);
        } else {
          newPositions = newPositions.map(p =>
            p.id === existingPosition.id
              ? { ...p, quantity: p.quantity - quantity }
              : p
          );
        }
      }

      return {
        ...state,
        balance: newBalance,
        positions: newPositions,
        trades: [newTrade, ...state.trades],
      };
    }

    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };

    default:
      return state;
  }
}

const TradingContext = createContext<{
  state: TradingState;
  dispatch: React.Dispatch<TradingAction>;
  executeTrade: (assetId: string, type: 'buy' | 'sell', quantity: number) => void;
} | undefined>(undefined);

export function TradingProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(tradingReducer, initialState);

  useEffect(() => {
    // Initialize mock data
    const initialAssets = generateMockData();
    dispatch({ type: 'UPDATE_ASSETS', payload: initialAssets });
    dispatch({ type: 'SET_LOADING', payload: false });

    // Set up real-time updates
    const interval = setInterval(() => {
      const updatedAssets = updatePriceData(state.assets);
      dispatch({ type: 'UPDATE_ASSETS', payload: updatedAssets });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const executeTrade = (assetId: string, type: 'buy' | 'sell', quantity: number) => {
    const asset = state.assets.find(a => a.id === assetId);
    if (!asset) return;

    dispatch({ 
      type: 'EXECUTE_TRADE', 
      payload: { assetId, type, quantity, price: asset.price } 
    });
  };

  return (
    <TradingContext.Provider value={{ state, dispatch, executeTrade }}>
      {children}
    </TradingContext.Provider>
  );
}

export function useTrading() {
  const context = useContext(TradingContext);
  if (!context) {
    throw new Error('useTrading must be used within TradingProvider');
  }
  return context;
}