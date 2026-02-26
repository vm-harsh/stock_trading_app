import React, { useState } from 'react';
import api from '../axiosInstance';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export default function StockChart() {
  const [symbol, setSymbol] = useState('');
  const [data, setData] = useState([]);

  const load = async () => {
    if (!symbol) return;
    try {
      const res = await api.get(`/stocks/history/${symbol}`);
      // expected array with { date, close }
      const formatted = res.data.map(d => ({ date: d.date.split('T')[0], close: d.close }));
      setData(formatted.reverse()); // oldest first
    } catch (err) {
      console.error(err);
      setData([]);
    }
  };

  return (
    <div className="container mt-4">
      <h3>Stock Chart</h3>
      <div className="d-flex gap-2 mb-2">
        <input
          className="form-control"
          placeholder="Symbol"
          value={symbol}
          onChange={e => setSymbol(e.target.value.toUpperCase())}
          style={{ maxWidth: '200px' }}
        />
        <button className="btn btn-primary" onClick={load}>
          Load
        </button>
      </div>
      {data.length > 0 && (
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <XAxis dataKey="date" />
              <YAxis domain={["auto", "auto"]} />
              <Tooltip />
              <Line type="monotone" dataKey="close" stroke="#1976d2" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
