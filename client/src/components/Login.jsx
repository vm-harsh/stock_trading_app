import { useState, useContext } from 'react';
import api from '../axiosInstance';
import { useNavigate } from 'react-router-dom';
import { GeneralContext } from '../context/GeneralContext';

export default function Login() {
  const [form, setForm] = useState({ identifier: '', password: '' });
  const navigate = useNavigate();

  const { setUser } = useContext(GeneralContext);

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const identifier = form.identifier.trim();
      const payload = {};
      // simple heuristic: contains '@' -> email, else username
      if (identifier.includes('@')) payload.email = identifier;
      else payload.username = identifier;
      payload.password = form.password;

      await api.post('/users/login', payload);
      // fetch dashboard to populate context
      const resp = await api.get('/users/dashboard');
      setUser(resp.data.user);
      navigate('/home');
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <h3 className="text-center mb-4">Login</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Email or Username</label>
          <input
            type="text"
            className="form-control"
            value={form.identifier}
            onChange={e => setForm({ ...form, identifier: e.target.value })}
            placeholder="you@example.com or yourusername"
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">
          Login
        </button>
      </form>
    </div>
  );
}
