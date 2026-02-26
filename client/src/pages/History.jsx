import React from 'react';
import TransactionList from '../components/TransactionList';

export default function History() {
  return (
    <div className="container mt-4">
      <h3>Trading History</h3>
      <TransactionList />
    </div>
  );
}
