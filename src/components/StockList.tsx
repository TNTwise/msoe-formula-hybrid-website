import React from 'react';
import type { Stock } from '../data/mockData';

interface StockListProps {
  stocks: Stock[];
}

const StockList: React.FC<StockListProps> = ({ stocks }) => {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #ddd' }}>
            <th style={{ padding: '12px' }}>Symbol</th>
            <th style={{ padding: '12px' }}>Name</th>
            <th style={{ padding: '12px' }}>Price</th>
            <th style={{ padding: '12px' }}>Change</th>
            <th style={{ padding: '12px' }}>% Change</th>
          </tr>
        </thead>
        <tbody>
          {stocks.map((stock) => (
            <tr key={stock.symbol} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '12px', fontWeight: 'bold' }}>{stock.symbol}</td>
              <td style={{ padding: '12px' }}>{stock.name}</td>
              <td style={{ padding: '12px' }}>${stock.price.toFixed(2)}</td>
              <td style={{ padding: '12px', color: stock.change >= 0 ? 'green' : 'red' }}>
                {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}
              </td>
              <td style={{ padding: '12px', color: stock.change >= 0 ? 'green' : 'red' }}>
                {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StockList;
