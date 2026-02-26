import React, { useContext } from 'react';
import { GeneralContext } from '../context/GeneralContext';
import TransactionForm from '../components/TransactionForm';

export default function Profile() {
  const { user, setUser } = useContext(GeneralContext);

  return (
    <div className="container mt-4">
      <div className="card p-3">
        <h4>Profile</h4>
        <p>Username: {user?.username}</p>
        <p>Email: {user?.email}</p>
        <p>Type: {user?.userType}</p>
        <p>Balance: ${user?.balance?.toFixed(2) ?? 0}</p>
        <div className="mt-3">
          <div className="small text-muted mb-1">
            Deposit or withdraw funds from your account below.
          </div>
          <TransactionForm
            onComplete={tx => {
              setUser(prev => ({
                ...prev,
                balance:
                  prev.balance + (tx.type === 'deposit' ? tx.amount : -tx.amount),
              }));
            }}
          />
        </div>
      </div>
    </div>
  );
}
