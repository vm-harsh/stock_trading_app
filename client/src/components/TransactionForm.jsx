import { useState } from 'react';
import api from '../axiosInstance';

export default function TransactionForm({ onComplete }) {
  const [tx, setTx] = useState({ type: 'deposit', amount: 0 });
  const submit = async e => {
    e.preventDefault();
    try {
      await api.post('/transactions/create', {
        type: tx.type,
        amount: tx.amount,
        paymentMode: 'wallet'
      });
      onComplete && onComplete(tx);
    } catch (err) {
      alert(err.response?.data?.message || 'Transaction failed');
    }
  };

  return (
    <form className="d-flex align-items-center gap-2" onSubmit={submit}>
      <div className="d-flex flex-column">
        <label className="form-label mb-0 small" htmlFor="txType">
          Transaction
        </label>
        <select
          id="txType"
          className="form-select form-select-sm"
          value={tx.type}
          onChange={e => setTx({ ...tx, type: e.target.value })}
          style={{ width: '120px' }}
        >
          <option value="deposit">Deposit</option>
          <option value="withdraw">Withdraw</option>
        </select>
      </div>
      <div className="d-flex flex-column">
        <label className="form-label mb-0 small" htmlFor="txAmount">
          Amount
        </label>
        <input
          id="txAmount"
          type="number"
          className="form-control form-control-sm"
          placeholder="Amount"
          value={tx.amount}
          onChange={e => setTx({ ...tx, amount: +e.target.value })}
          style={{ width: '100px' }}
        />
      </div>
      <button type="submit" className="btn btn-sm btn-primary">
        {tx.type === 'deposit' ? 'Deposit' : 'Withdraw'}
      </button>
    </form>
  );
}
