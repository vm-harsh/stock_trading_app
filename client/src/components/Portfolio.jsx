import { useEffect, useState } from 'react';
import api from '../axiosInstance';

export default function Portfolio() {
  const [portfolios, setPortfolios] = useState([]);

  useEffect(() => {
    async function fetch() {
      try {
        const res = await api.get('/portfolios');
        setPortfolios(res.data);
      } catch (err) {
        console.error(err);
      }
    }
    fetch();
  }, []);

  return (
    <div className="container mt-4">
      <h3>Your Portfolios</h3>
      <div className="list-group">
        {portfolios.map(p => (
          <div key={p._id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <strong>{p.name}</strong>
              <div className="small">{p.holdings.length} holdings</div>
            </div>
            <div>
              <a href={`/portfolio/${p._id}`} className="btn btn-sm btn-outline-primary">View</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
