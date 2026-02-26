import { useState, useEffect } from 'react';
import api from '../axiosInstance';

export default function OrderForm({ stockId, symbol, stockPrice, onComplete }) {
  const [order, setOrder] = useState({ orderType: 'buy', quantity: 0 });
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setTotal(order.quantity * (stockPrice || 0));
  }, [order.quantity, stockPrice]);

  const submit = async e => {
    e.preventDefault();
    try {
      const endpoint = order.orderType === 'buy' ? '/orders/buy' : '/orders/sell';
      await api.post(endpoint, { stockId, quantity: order.quantity, price: stockPrice });
      onComplete && onComplete();
      setOrder(prev => ({ ...prev, quantity: 0 }));
    } catch (err) {
      alert(err.response?.data?.message || 'Order failed');
    }
  };

  return (
    <form onSubmit={submit} className="d-flex align-items-center gap-2">
      <div className="d-flex flex-column">
        <label className="form-label mb-0 small" htmlFor="orderTypeSelect">
          Type
        </label>
        <select
          id="orderTypeSelect"
          className="form-select form-select-sm"
          value={order.orderType}
          onChange={e => setOrder({ ...order, orderType: e.target.value })}
          style={{ width: '80px' }}
        >
          <option value="buy">Buy</option>
          <option value="sell">Sell</option>
        </select>
      </div>
      <div className="d-flex flex-column">
        <label className="form-label mb-0 small" htmlFor="orderQty">
          Quantity
        </label>
        <input
          id="orderQty"
          type="number"
          className="form-control form-control-sm"
          placeholder="Quantity"
          value={order.quantity}
          onChange={e => setOrder({ ...order, quantity: +e.target.value })}
          style={{ width: '60px' }}
        />
      </div>
      <div className="d-flex flex-column">
        <label className="form-label mb-0 small">Price/ea</label>
        <div className="form-control form-control-sm" style={{ width: '80px' }}>
          ${stockPrice?.toFixed(2) ?? '0.00'}
        </div>
      </div>
      <div className="d-flex flex-column">
        <label className="form-label mb-0 small">Total</label>
        <div className="form-control form-control-sm" style={{ width: '80px' }}>
          ${total.toFixed(2)}
        </div>
      </div>
      <button type="submit" className="btn btn-sm btn-primary">
        {order.orderType === 'buy' ? 'Buy' : 'Sell'}
      </button>
    </form>
  );
}
