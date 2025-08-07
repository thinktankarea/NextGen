import { Asset } from '../contexts/TradingContext';

const stocks = [
  { symbol: 'AAPL', name: 'Apple Inc.', basePrice: 150 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', basePrice: 2500 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', basePrice: 300 },
  { symbol: 'TSLA', name: 'Tesla Inc.', basePrice: 800 },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', basePrice: 3200 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', basePrice: 400 },
];

const forex = [
  { symbol: 'EUR/USD', name: 'Euro/US Dollar', basePrice: 1.0850 },
  { symbol: 'GBP/USD', name: 'British Pound/US Dollar', basePrice: 1.2650 },
  { symbol: 'USD/JPY', name: 'US Dollar/Japanese Yen', basePrice: 149.50 },
  { symbol: 'AUD/USD', name: 'Australian Dollar/US Dollar', basePrice: 0.6750 },
  { symbol: 'USD/CAD', name: 'US Dollar/Canadian Dollar', basePrice: 1.3450 },
];

const crypto = [
  { symbol: 'BTC', name: 'Bitcoin', basePrice: 42000 },
  { symbol: 'ETH', name: 'Ethereum', basePrice: 2500 },
  { symbol: 'BNB', name: 'Binance Coin', basePrice: 250 },
  { symbol: 'ADA', name: 'Cardano', basePrice: 0.45 },
  { symbol: 'SOL', name: 'Solana', basePrice: 65 },
];

const commodities = [
  { symbol: 'GOLD', name: 'Gold', basePrice: 2000 },
  { symbol: 'SILVER', name: 'Silver', basePrice: 25 },
  { symbol: 'OIL', name: 'Crude Oil', basePrice: 80 },
  { symbol: 'NATGAS', name: 'Natural Gas', basePrice: 3.5 },
];

const allAssets = [
  ...stocks.map(s => ({ ...s, type: 'stock' as const })),
  ...forex.map(f => ({ ...f, type: 'forex' as const })),
  ...crypto.map(c => ({ ...c, type: 'crypto' as const })),
  ...commodities.map(c => ({ ...c, type: 'commodity' as const })),
];

export function generateMockData(): Asset[] {
  return allAssets.map((asset, index) => {
    const volatility = asset.type === 'crypto' ? 0.05 : asset.type === 'forex' ? 0.01 : 0.03;
    const priceChange = (Math.random() - 0.5) * volatility * asset.basePrice;
    const currentPrice = asset.basePrice + priceChange;
    const changePercent = (priceChange / asset.basePrice) * 100;
    
    const priceHistory = generatePriceHistory(asset.basePrice, 100);

    return {
      id: `${asset.type}-${index}`,
      symbol: asset.symbol,
      name: asset.name,
      type: asset.type,
      price: Number(currentPrice.toFixed(asset.type === 'forex' ? 4 : 2)),
      change: Number(priceChange.toFixed(2)),
      changePercent: Number(changePercent.toFixed(2)),
      volume: Math.floor(Math.random() * 10000000) + 1000000,
      marketCap: asset.type === 'stock' || asset.type === 'crypto' 
        ? Math.floor(currentPrice * (Math.random() * 1000000000 + 100000000)) 
        : undefined,
      high24h: currentPrice * (1 + Math.random() * 0.1),
      low24h: currentPrice * (1 - Math.random() * 0.1),
      priceHistory,
    };
  });
}

function generatePriceHistory(basePrice: number, points: number) {
  const history = [];
  let price = basePrice;
  const now = Date.now();
  
  for (let i = points; i >= 0; i--) {
    const change = (Math.random() - 0.5) * 0.02 * price;
    price += change;
    history.push({
      time: now - (i * 60000), // 1 minute intervals
      price: Number(price.toFixed(4)),
      volume: Math.floor(Math.random() * 1000000) + 10000,
    });
  }
  
  return history;
}

export function updatePriceData(currentAssets: Asset[]): Asset[] {
  return currentAssets.map(asset => {
    const volatility = asset.type === 'crypto' ? 0.02 : asset.type === 'forex' ? 0.005 : 0.01;
    const priceChange = (Math.random() - 0.5) * volatility * asset.price;
    const newPrice = Math.max(asset.price + priceChange, 0.01);
    const change = newPrice - asset.price;
    const changePercent = (change / asset.price) * 100;
    
    const newPricePoint = {
      time: Date.now(),
      price: Number(newPrice.toFixed(asset.type === 'forex' ? 4 : 2)),
      volume: Math.floor(Math.random() * 1000000) + 10000,
    };
    
    const updatedHistory = [...asset.priceHistory.slice(-99), newPricePoint];

    return {
      ...asset,
      price: Number(newPrice.toFixed(asset.type === 'forex' ? 4 : 2)),
      change: Number((asset.change + change).toFixed(2)),
      changePercent: Number((asset.changePercent + changePercent).toFixed(2)),
      volume: newPricePoint.volume,
      high24h: Math.max(asset.high24h, newPrice),
      low24h: Math.min(asset.low24h, newPrice),
      priceHistory: updatedHistory,
    };
  });
}