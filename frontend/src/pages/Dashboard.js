import React, { useEffect, useState } from 'react';
import { getDashboard } from '../api/api';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => { load(); }, []);

  const load = async () => {
    try { const d = await getDashboard(); setData(d); }
    catch (err) { setError(err.message); }
  };

  if (!data) return <div style={{ padding: 40, textAlign: 'center' }}>Loading dashboard...</div>;

  return (
    <div>
      <h1 style={{ fontSize: 24, marginBottom: 20 }}>Dashboard</h1>
      {error && <div style={{ color: '#b91c1c', marginBottom: 12 }}>{error}</div>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
        <Card title="Total Products" value={data.totalProducts} color="#3b82f6" />
        <Card title="Total Stock Units" value={data.totalQuantity} color="#10b981" />
        <Card title="Low Stock Items" value={data.lowStock.length} color="#ef4444" />
      </div>
      <div style={{ background: '#fff', padding: 20, borderRadius: 8, boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
        <h3 style={{ fontSize: 16, marginBottom: 12 }}>Low Stock Items</h3>
        {data.lowStock.length === 0 ? (
          <p style={{ color: '#6b7280', fontSize: 14 }}>No low stock items. Great!</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e5e7eb', textAlign: 'left' }}>
                <th style={{ padding: '8px 0' }}>Name</th><th style={{ padding: '8px 0' }}>SKU</th>
                <th style={{ padding: '8px 0' }}>Qty</th><th style={{ padding: '8px 0' }}>Threshold</th>
              </tr>
            </thead>
            <tbody>
              {data.lowStock.map(item => (
                <tr key={item._id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '8px 0' }}>{item.name}</td>
                  <td style={{ padding: '8px 0', color: '#6b7280' }}>{item.sku}</td>
                  <td style={{ padding: '8px 0', fontWeight: 600, color: '#ef4444' }}>{item.quantityOnHand}</td>
                  <td style={{ padding: '8px 0' }}>{item.lowStockThreshold}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

const Card = ({ title, value, color }) => (
  <div style={{ background: '#fff', padding: 20, borderRadius: 8, boxShadow: '0 1px 3px rgba(0,0,0,0.06)', borderLeft: `4px solid ${color}` }}>
    <div style={{ fontSize: 13, color: '#6b7280', marginBottom: 6 }}>{title}</div>
    <div style={{ fontSize: 28, fontWeight: 700, color }}>{value}</div>
  </div>
);

export default Dashboard;
