import { useEffect, useState, useContext } from 'react';
import api from '../axiosInstance';
import OrderForm from './OrderForm';
import { GeneralContext } from '../context/GeneralContext';

export default function Stocks() {
  const { user } = useContext(GeneralContext);
  const [stocks, setStocks] = useState([]);
  const [newStock, setNewStock] = useState({ symbol: '', name: '', exchange: '', sector: '', price: 0 });

  // load stocks + live prices
  const fetchStocks = async () => {
    try {
      const res = await api.get('/stocks');
      const list = res.data;
      const quotes = await Promise.all(
        list.map(s =>
          api
            .get(`/stocks/live/${s.symbol}`)
            .then(r => r.data)
            .catch(() => null)
        )
      );
      const merged = list.map((s, i) => ({
        ...s,
        price: quotes[i]?.price ?? s.currentPrice ?? s.price ?? 0
      }));
      setStocks(merged);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStocks();
    const interval = setInterval(fetchStocks, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="mb-0">Stocks</h3>
        {user && (
          <div className="small">
            Balance: <strong>${user.balance?.toFixed(2) ?? '0.00'}</strong>
          </div>
        )}
      </div>
      {user?.userType === 'admin' && (
        <>
          <div className="mb-2 small text-muted">
            As an admin you can add a new stock by providing its symbol, name, exchange,
            sector and initial price.
          </div>
          <form className="d-flex flex-wrap gap-2 mb-3" onSubmit={async e => {
          e.preventDefault();
          try {
            await api.post('/stocks', {
              symbol: newStock.symbol,
              name: newStock.name,
              exchange: newStock.exchange,
              sector: newStock.sector,
              currentPrice: parseFloat(newStock.price) || 0
            });
            setNewStock({ symbol: '', name: '', exchange: '', sector: '', price: 0 });
            const res = await api.get('/stocks');
            setStocks(res.data);
          } catch (error) {
            alert(error.response?.data?.message || 'Failed to create');
          }
        }}>
          <div className="d-flex flex-column" style={{ maxWidth: '100px' }}>
            <label className="form-label mb-0 small">Symbol</label>
            <input
              className="form-control form-control-sm"
              placeholder="Symbol"
              value={newStock.symbol}
              onChange={e => setNewStock({ ...newStock, symbol: e.target.value.toUpperCase() })}
            />
          </div>
          <div className="d-flex flex-column" style={{ maxWidth: '150px' }}>
            <label className="form-label mb-0 small">Name</label>
            <input
              className="form-control form-control-sm"
              placeholder="Name"
              value={newStock.name}
              onChange={e => setNewStock({ ...newStock, name: e.target.value })}
            />
          </div>
          <div className="d-flex flex-column" style={{ maxWidth: '120px' }}>
            <label className="form-label mb-0 small">Exchange</label>
            <input
              className="form-control form-control-sm"
              placeholder="Exchange"
              value={newStock.exchange}
              onChange={e => setNewStock({ ...newStock, exchange: e.target.value })}
            />
          </div>
          <div className="d-flex flex-column" style={{ maxWidth: '120px' }}>
            <label className="form-label mb-0 small">Sector</label>
            <input
              className="form-control form-control-sm"
              placeholder="Sector"
              value={newStock.sector}
              onChange={e => setNewStock({ ...newStock, sector: e.target.value })}
            />
          </div>
          <div className="d-flex flex-column" style={{ maxWidth: '100px' }}>
            <label className="form-label mb-0 small">Price</label>
            <input
              className="form-control form-control-sm"
              type="number"
              placeholder="Price"
              value={newStock.price}
              onChange={e => setNewStock({ ...newStock, price: e.target.value })}
            />
          </div>
          <button type="submit" className="btn btn-primary btn-sm" style={{ alignSelf: 'end' }}>
            Add Stock
          </button>
        </form>
        </>
      )}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Name</th>
            <th>Price</th>
            <th>Action</th>
            {user?.userType === 'admin' && <th>Admin</th>}
          </tr>
        </thead>
        <tbody>
          {stocks.map(s => (
            <tr key={s._id}>
              <td>{s.symbol}</td>
              <td>{s.name}</td>
              <td>${s.price}</td>
              <td>
                <OrderForm stockId={s._id} symbol={s.symbol} stockPrice={s.price} onComplete={() => alert('order submitted')} />
              </td>
              {user?.userType === 'admin' && (
                <td>
                  <button
                    className="btn btn-sm btn-outline-secondary me-1"
                    onClick={async () => {
                      const newName = prompt('New name', s.name);
                      const newPrice = prompt('Set price', s.currentPrice || 0);
                      if (newName || newPrice != null) {
                        try {
                          const update = {};
                          if (newName) update.name = newName;
                          if (newPrice != null && newPrice !== '') update.currentPrice = parseFloat(newPrice) || 0;
                          await api.put(`/stocks/${s._id}`, update);
                          fetchStocks();
                        } catch (err) {
                          alert('Update failed');
                        }
                      }
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={async () => {
                      if (window.confirm('Delete stock?')) {
                        await api.delete(`/stocks/${s._id}`);
                        fetchStocks();
                      }
                    }}
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}