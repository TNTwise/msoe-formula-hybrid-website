export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

export interface Member {
  id: string;
  name: string;
  portfolioValue: number;
  stocks: string[];
}

export const MOCK_STOCKS: Stock[] = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 175.22, change: 1.22, changePercent: 0.7 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 415.10, change: -2.15, changePercent: -0.52 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.50, change: 0.85, changePercent: 0.6 },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 178.10, change: -1.10, changePercent: -0.62 },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 170.40, change: 5.20, changePercent: 3.05 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 880.15, change: 12.40, changePercent: 1.43 },
  { symbol: 'META', name: 'Meta Platforms Inc.', price: 490.20, change: -3.40, changePercent: -0.69 },
  { symbol: 'NFLX', name: 'Netflix Inc.', price: 610.10, change: 2.10, changePercent: 0.34 },
];

export const MOCK_MEMBERS: Member[] = [
  { id: '1', name: 'Alice Johnson', portfolioValue: 12500.50, stocks: ['AAPL', 'MSFT', 'NVDA'] },
  { id: '2', name: 'Bob Smith', portfolioValue: 11200.20, stocks: ['TSLA', 'AMZN', 'GOOGL'] },
  { id: '3', name: 'Charlie Brown', portfolioValue: 9800.75, stocks: ['AAPL', 'META', 'NFLX'] },
  { id: '4', name: 'Diana Prince', portfolioValue: 15400.10, stocks: ['NVDA', 'MSFT', 'AAPL'] },
  { id: '5', name: 'Ethan Hunt', portfolioValue: 8700.40, stocks: ['TSLA', 'AMZN', 'META'] },
];
