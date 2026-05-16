import React, { useEffect, useState } from 'react';
import { getSettings, updateSettings } from '../api/api';

const Settings = () => {
  const [threshold, setThreshold] = useState(5);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getSettings().then(s => {
      if (s && s.defaultLowStockThreshold !== undefined) setThreshold(s.defaultLowStockThreshold);
    }).catch(err => setError(err.message));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await updateSettings({ defaultLowStockThreshold: Number(threshold) });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) { setError(err.message); }
  };

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', background: '#fff', padding: 28, borderRadius: 8, boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
      <h2 style={{ fontSize: 20, marginBottom: 20 }}>Settings</h2>
      {error && <div style={{ background: '#fee2e2', color: '#b91c1c', padding: 10, borderRadius: 4, marginBottom: 16, fontSize: 13 }}>{error}</div>}
      {saved && <div style={{ background: '#d1fae5', color: '#065f46', padding: 10, borderRadius: 4, marginBottom: 16, fontSize: 13 }}>Settings saved successfully!</div>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 20 }}>
          <label style={{ display: 'block', fontSize: 13, marginBottom: 4, fontWeight: 500 }}>Default Low Stock Threshold</label>
          <input type="number" value={threshold} onChange={e => setThreshold(e.target.value)} style={{ width: '100%', padding: 10, border: '1px solid #d1d5db', borderRadius: 4 }} />
          <p style={{ fontSize: 12, color: '#6b7280', marginTop: 6 }}>Used when a product has no individual threshold set.</p>
        </div>
        <button type="submit" style={{ padding: '10px 20px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontWeight: 600 }}>Save Settings</button>
      </form>
    </div>
  );
};

export default Settings;
