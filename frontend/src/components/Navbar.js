import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <nav style={{ background: '#1f2937', color: '#fff', padding: '12px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontSize: 20, fontWeight: 700 }}>StockFlow</Link>
        {user && (
          <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            <Link to="/" style={{ color: '#d1d5db', textDecoration: 'none', fontSize: 14 }}>Dashboard</Link>
            <Link to="/products" style={{ color: '#d1d5db', textDecoration: 'none', fontSize: 14 }}>Products</Link>
            <Link to="/settings" style={{ color: '#d1d5db', textDecoration: 'none', fontSize: 14 }}>Settings</Link>
            <span style={{ fontSize: 13, color: '#9ca3af' }}>{user.organization || user.email}</span>
            <button onClick={handleLogout} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '6px 14px', borderRadius: 4, cursor: 'pointer', fontSize: 13 }}>Logout</button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
