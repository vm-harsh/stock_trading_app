import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import NavBar from './components/NavBar';
import { GeneralProvider } from './context/GeneralContext';
import Landing from './pages/Landing';
import Home from './pages/Home';
import Profile from './pages/Profile';
import PortfolioPage from './pages/Portfolio';
import History from './pages/History';
import StockChart from './pages/StockChart';
import Users from './pages/Users';
import Admin from './pages/Admin';
import AllOrders from './pages/AllOrders';
import AllTransactions from './pages/AllTransactions';
import AdminStockChart from './pages/AdminStockChart';
import Login from './components/Login';
import Register from './components/Register';
import Stocks from './components/Stocks';

function App() {
  return (
    <GeneralProvider>
      <BrowserRouter>
        <NavBar />
        <div className="container-fluid app-container">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/home" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/history" element={<History />} />
            <Route path="/stock-chart" element={<StockChart />} />
            <Route path="/users" element={<Users />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/admin/stock-chart" element={<AdminStockChart />} />
            <Route path="/orders" element={<AllOrders />} />
            <Route path="/transactions" element={<AllTransactions />} />
            <Route path="/stocks" element={<Stocks />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </div>
      </BrowserRouter>
    </GeneralProvider>
  );
}

export default App;
