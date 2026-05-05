import React, { useState } from 'react';
import StockList from './components/StockList';
import Leaderboard from './components/Leaderboard';
import About from './components/About';
import { MOCK_STOCKS, MOCK_MEMBERS } from './data/mockData';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'stocks' | 'leaderboard' | 'about'>('stocks');

  const tabStyle = (tab: string) => ({
    padding: '10px 20px',
    cursor: 'pointer',
    backgroundColor: activeTab === tab ? '#007bff' : '#f8f9fa',
    color: activeTab === tab ? 'white' : 'black',
    border: '1px solid #ddd',
    borderBottom: 'none',
    borderRadius: '5px 5px 0 0',
    marginRight: '5px',
    fontWeight: 'bold' as const,
  });

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ color: '#2c3e50', fontSize: '2.5rem' }}>University Stock Club</h1>
        <p style={{ color: '#7f8c8d' }}>Track markets, compete with peers, and learn to invest.</p>
      </header>

      <nav style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
        <button style={tabStyle('stocks')} onClick={() => setActiveTab('stocks')}>Market Watch</button>
        <button style={tabStyle('leaderboard')} onClick={() => setActiveTab('leaderboard')}>Leaderboard</button>
        <button style={tabStyle('about')} onClick={() => setActiveTab('about')}>About</button>
      </nav>

      <main style={{ 
        backgroundColor: '#fff', 
        padding: '30px', 
        borderRadius: '0 0 10px 10px', 
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        border: '1px solid #ddd',
        borderTop: 'none'
      }}>
        {activeTab === 'stocks' && <StockList stocks={MOCK_STOCKS} />}
        {activeTab === 'leaderboard' && <Leaderboard members={MOCK_MEMBERS} />}
        {activeTab === 'about' && <About />}
      </main>

      <footer style={{ textAlign: 'center', marginTop: '40px', color: '#95a5a6', fontSize: '0.9rem' }}>
        &copy; 2026 University Stock Club. All rights reserved.
      </footer>
    </div>
  );
};

export default App;
