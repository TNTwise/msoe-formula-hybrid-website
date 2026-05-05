import React from 'react';

const About: React.FC = () => {
  return (
    <div style={{ lineHeight: '1.6', color: '#333' }}>
      <h2>About the University Stock Club</h2>
      <p>
        Welcome to the University Stock Club! Our mission is to educate students on the 
        fundamentals of investing, financial analysis, and portfolio management.
      </p>
      <p>
        We provide a simulated environment where members can practice trading without 
        financial risk, competing in a friendly leaderboard to see who can build the 
        most successful portfolio.
      </p>
      <p>
        Join us every Tuesday at 6 PM in the Student Union for our weekly market review.
      </p>
    </div>
  );
};

export default About;
