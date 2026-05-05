import React from 'react';
import type { Member } from '../data/mockData';

interface LeaderboardProps {
  members: Member[];
}

const Leaderboard: React.FC<LeaderboardProps> = ({ members }) => {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #ddd' }}>
            <th style={{ padding: '12px' }}>Rank</th>
            <th style={{ padding: '12px' }}>Member</th>
            <th style={{ padding: '12px' }}>Portfolio Value</th>
          </tr>
        </thead>
        <tbody>
          {members
            .sort((a, b) => b.portfolioValue - a.portfolioValue)
            .map((member, index) => (
              <tr key={member.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '12px' }}>{index + 1}</td>
                <td style={{ padding: '12px' }}>{member.name}</td>
                <td style={{ padding: '12px', fontWeight: 'bold' }}>${member.portfolioValue.toLocaleString()}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default Leaderboard;
