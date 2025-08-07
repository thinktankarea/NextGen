import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine
} from 'recharts';
import { format } from 'date-fns';

interface PriceChartProps {
  data: Array<{ time: number; price: number; volume: number }>;
}

export default function PriceChart({ data }: PriceChartProps) {
  const formatXAxis = (tickItem: number) => {
    return format(new Date(tickItem), 'HH:mm');
  };

  const formatTooltip = (value: any, name: string, props: any) => {
    if (name === 'price') {
      return [`$${value.toFixed(4)}`, 'Price'];
    }
    return [value, name];
  };

  const formatLabel = (label: number) => {
    return format(new Date(label), 'MMM dd, HH:mm');
  };

  const currentPrice = data[data.length - 1]?.price || 0;
  const startPrice = data[0]?.price || 0;
  const isPositive = currentPrice >= startPrice;

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
          <XAxis 
            dataKey="time"
            tickFormatter={formatXAxis}
            stroke="currentColor"
            fontSize={12}
            opacity={0.6}
            axisLine={false}
            tickLine={false}
          />
          <YAxis 
            domain={['dataMin - 1', 'dataMax + 1']}
            tickFormatter={(value) => `$${value.toFixed(2)}`}
            stroke="currentColor"
            fontSize={12}
            opacity={0.6}
            axisLine={false}
            tickLine={false}
            width={60}
          />
          <Tooltip 
            formatter={formatTooltip}
            labelFormatter={formatLabel}
            contentStyle={{
              backgroundColor: 'var(--tooltip-bg, rgba(0, 0, 0, 0.8))',
              border: 'none',
              borderRadius: '8px',
              color: 'var(--tooltip-color, white)',
            }}
          />
          <ReferenceLine 
            y={currentPrice} 
            stroke={isPositive ? '#10B981' : '#EF4444'}
            strokeDasharray="2 2"
            opacity={0.5}
          />
          <Line
            type="monotone"
            dataKey="price"
            stroke={isPositive ? '#10B981' : '#EF4444'}
            strokeWidth={2}
            dot={false}
            activeDot={{ 
              r: 4, 
              fill: isPositive ? '#10B981' : '#EF4444',
              stroke: '#fff',
              strokeWidth: 2
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}