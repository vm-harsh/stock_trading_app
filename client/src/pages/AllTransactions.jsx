import React, { useEffect, useState, useContext } from 'react';
import api from '../axiosInstance';
import { GeneralContext } from '../context/GeneralContext';

export default function AllTransactions() {
  const { user } = useContext(GeneralContext);
  const [txns, setTxns] = useState([]);

  const load = async () => {
    try {
      const url = user?.userType === 'admin' ? '/transactions/all' : '/transactions/my-transactions';
      const res = await api.get(url);
      setTxns(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (user) load();
  }, [user]);

  return (
    <div className="container mt-4">
      <h3>{user?.userType === 'admin' ? 'All Transactions' : 'My Transactions'}</h3>
      <table className="table table-striped">
        <thead>
          <tr>
            {user?.userType === 'admin' && <th>User</th>}
            <th>Type</th>
            <th>Amount</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {txns.map(t => (
            <tr key={t._id}>
              {user?.userType === 'admin' && (
                <td>{t.user?.username || t.user}</td>
              )}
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
