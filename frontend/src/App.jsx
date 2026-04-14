import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { DarkModeProvider } from './context/DarkModeContext';
import Layout from './components/Layout/Layout';
import Login from './pages/Login';
import Overview from './pages/Overview';
import Products from './pages/Products';
import Orders from './pages/Orders';
import Shipping from './pages/Shipping';
import Categories from './pages/Categories';
import Pricing from './pages/Pricing';
import Inventory from './pages/Inventory';
import Customers from './pages/Customers';
import Promotions from './pages/Promotions';
import Finance from './pages/Finance';
import Reports from './pages/Reports';

function ProtectedRoutes() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/products" element={<Products />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/shipping" element={<Shipping />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/promotions" element={<Promotions />} />
        <Route path="/finance" element={<Finance />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </Layout>
  );
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-indigo-200 dark:border-indigo-800 border-t-indigo-600 dark:border-t-indigo-400 rounded-full animate-spin mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400 font-medium">Đang tải...</p>
        </div>
      </div>
    );
  }

  return (
    <DarkModeProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/*" element={isLoggedIn ? <ProtectedRoutes /> : <Navigate to="/login" />} />
        </Routes>
      </Router>
    </DarkModeProvider>
  );
}

export default App;
