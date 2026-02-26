import React, { useEffect, useState } from 'react';
import api from '../axiosInstance';

export default function PortfolioPage() {
  const [portfolios, setPortfolios] = useState([]);
  const [stocks, setStocks] = useState([]);
  const [newName, setNewName] = useState('');

  const loadData = async () => {
    try {
      const [pRes, sRes] = await Promise.all([api.get('/portfolios'), api.get('/stocks')]);
      setPortfolios(pRes.data || []);
      setStocks(sRes.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const createPortfolio = async e => {
    e.preventDefault();
    try {
      await api.post('/portfolios/create', { name: newName });
      setNewName('');
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed');
    }
  };

  const deletePortfolio = async id => {
    if (!window.confirm('Remove this portfolio?')) return;
    await api.delete(`/portfolios/${id}`);
    loadData();
  };

  const addHolding = async (portfolioId, stockId, quantity, price) => {
    await api.put(`/portfolios/${portfolioId}/holdings`, { stockId, quantity, price });
    loadData();
  };

  return (
    <div className="container mt-4">
      <h3>Your Portfolios</h3>

      <form className="d-flex mb-3" onSubmit={createPortfolio}>
        <div className="d-flex flex-column me-2">
          <label className="form-label mb-0 small" htmlFor="newPortfolioName">
            Portfolio name
          </label>
          <input
            id="newPortfolioName"
            type="text"
            className="form-control"
            placeholder="e.g. Tech Stocks"
            value={newName}
            onChange={e => setNewName(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary align-self-end">
          Create
        </button>
      </form>

      {portfolios.map(p => (
        <div key={p._id} className="card mb-2">
          <div className="card-body p-2">
            <div className="d-flex justify-content-between align-items-center">
              <h5 className="card-title mb-0">{p.name}</h5>
              <button className="btn btn-sm btn-outline-danger" onClick={() => deletePortfolio(p._id)}>
                &times;
              </button>
            </div>
            <div className="mt-2">
              <table className="table table-sm mb-0">
                <thead>
                  <tr>
                    <th>Symbol</th>
                    <th>Qty</th>
                    <th>Avg Price</th>
                  </tr>
                </thead>
                <tbody>
                  {(p.holdings || []).map(h => (
                    <tr key={h._id || (h.stockId && h.stockId._id)}>
                      <td>{(h.stockId && (h.stockId.symbol || h.stockId.name)) || (h.stock && (h.stock.symbol || h.stock.name))}</td>
                      <td>{h.quantity}</td>
                      <td>${(h.averagePrice || h.price || 0).toFixed(2)}</td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan="3">
                      <AddHoldingForm portfolioId={p._id} stocks={stocks} onAdd={addHolding} />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function AddHoldingForm({ portfolioId, stocks, onAdd }) {
  const [stockId, setStockId] = useState('');
  const [quantity, setQuantity] = useState(0);
  const [price, setPrice] = useState(0);

  const submit = e => {
    e.preventDefault();
    if (!stockId || quantity <= 0 || price <= 0) return;
    onAdd(portfolioId, stockId, quantity, price);
    setStockId('');
    setQuantity(0);
    setPrice(0);
  };

  return (
    <form className="d-flex gap-2 align-items-center" onSubmit={submit}>
      <select
        className="form-select form-select-sm"
        value={stockId}
        onChange={e => setStockId(e.target.value)}
        style={{ minWidth: 140 }}
      >
        <option value="">Select stock</option>
        {stocks.map(s => (
          <option key={s._id} value={s._id}>
            {s.symbol}
          </option>
        ))}
      </select>
      <input
        type="number"
        className="form-control form-control-sm"
        placeholder="Qty"
        value={quantity}
        onChange={e => setQuantity(+e.target.value)}
        style={{ width: 80 }}
      />
      <input
        type="number"
        className="form-control form-control-sm"
        placeholder="Price"
        value={price}
        onChange={e => setPrice(+e.target.value)}
        style={{ width: 100 }}
      />
      <button type="submit" className="btn btn-sm btn-primary">
        Add
      </button>
    </form>
  );
}
