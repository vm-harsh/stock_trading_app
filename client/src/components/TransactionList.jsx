import { useEffect, useState } from 'react';
import api from '../axiosInstance';

export default function TransactionList() {
  const [txns, setTxns] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get('/transactions/my-transactions');
        setTxns(res.data);
      } catch (err) {
        console.error(err);
      }
    }
    load();
  }, []);

  return (
    <div className="container mt-2">
      <h5>Recent Transactions</h5>
      <table className="table table-sm table-striped">
        <thead>
          <tr>
            <th>Type</th>
            <th>Amount</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {txns.map(t => (
            <tr key={t._id}>
              <td>{t.type}</td>
              <td>${t.amount.toFixed(2)}</td>
              <td>{new Date(t.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
