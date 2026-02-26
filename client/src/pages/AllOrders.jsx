import React, { useEffect, useState, useContext } from 'react';
import api from '../axiosInstance';
import { GeneralContext } from '../context/GeneralContext';

export default function AllOrders() {
  const { user } = useContext(GeneralContext);
  const [orders, setOrders] = useState([]);

  const load = async () => {
    try {
      const url = user?.userType === 'admin' ? '/orders/all' : '/orders/my';
      const res = await api.get(url);
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (user) load();
  }, [user]);

  const updateStatus = async (orderId, status) => {
    try {
      await api.put(`/orders/update/${orderId}`, { status });
      load();
    } catch (err) {
      console.error(err);
    }
  };

  const cancelOrder = async orderId => {
    try {
      await api.put(`/orders/cancel/${orderId}`);
      load();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-4">
      <h3>{user?.userType === 'admin' ? 'All Orders' : 'My Orders'}</h3>
      <table className="table table-striped">
        <thead>
          <tr>
            {user?.userType === 'admin' && <th>User</th>}
            <th>Symbol</th>
            <th>Name</th>
            <th>Type</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Total</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o._id}>
              {user?.userType === 'admin' && (
                <td>{o.user?.username || o.user}</td>
              )}
              <td>{o.symbol}</td>
              <td>{o.name}</td>
              <td>{o.orderType}</td>
              <td>{o.quantity}</td>
              <td>${o.price.toFixed(2)}</td>
              <td>${o.totalPrice.toFixed(2)}</td>
              <td>{o.orderStatus}</td>
              <td>
                {user?.userType === 'admin' ? (
                  <select
                    className="form-select form-select-sm"
                    value={o.orderStatus}
                    onChange={e => updateStatus(o._id, e.target.value)}
                    style={{ width: '120px' }}
                  >
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                ) : (
                  o.orderStatus === 'pending' && (
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => cancelOrder(o._id)}
                    >
                      Cancel
                    </button>
                  )
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
