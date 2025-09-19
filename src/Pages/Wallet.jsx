// Wallet.js
import React from 'react';
import "../CSS/Wallet.css"

const Wallet = () => {
  const balance = 500;
  const transactions = [
    { id: 1, type: 'Parking', amount: 100, date: '2025-08-28' },
    { id: 2, type: 'ParKing', amount: 200, date: '2025-08-27' },
    { id: 3, type: 'Received', amount: 800, date: '2025-08-25' },
  ];

  return (
    <div className="wallet-container">
      <h2>My Wallet</h2>
      <div className="balance-card">
        <p>Current Balance</p>
        <h1>${balance.toFixed(2)}</h1>
         <p>Researve balance</p>
        <h1>$100</h1>
      </div>

      <div className="actions">
       
        <button className="receive-btn">Add Money</button>
      </div>

      <div className="transactions">
        <h3>Recent Transactions</h3>
        <ul>
          {transactions.map(tx => (
            <li key={tx.id} className={tx.type.toLowerCase()}>
              <span>{tx.type}</span>
              <span>${tx.amount}</span>
              <span>{tx.date}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Wallet;
