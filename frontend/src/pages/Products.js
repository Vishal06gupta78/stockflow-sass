import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts, deleteProduct, adjustStock } from '../api/api';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [adjusting, setAdjusting] = useState(null);
  const [adjValue, setAdjValue] = useState('');
  const [adjNote, setAdjNote] = useState('');

  useEffect(() => { load(); }, []);

  const load = async () => {
    try { const data = await getProducts(); setProducts(data); }
    catch (err) { setError(err.message); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    try { await deleteProduct(id); load(); }
    catch (err) { setError(err.message); }
  };

  const handleAdjust = async (id) => {
    if (!adjValue) return;
    try { await adjustStock(id, { adjustment: Number(adjValue), note: adjNote }); setAdjusting(null); setAdjValue(''); setAdjNote(''); load(); }
    catch (err) { setError(err.message); }
  };

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1 style={{ fontSize: 24 }}>Products</h1>
        <Link to="/products/new" style={{ background: '#2563eb', color: '#fff', padding: '8px 16px', borderRadius: 4, textDecoration: 'none', fontSize: 14 }}>+ Add Product</Link>
      </div>
      {error && <div style={{ color: '#b91c1c', marginBottom: 12 }}>{error}</div>}
      <input placeholder="Search by name or SKU..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: '100%', maxWidth: 320, padding: 10, border: '1px solid #d1d5db', borderRadius: 4, marginBottom: 16 }} />
      <div style={{ background: '#fff', borderRadius: 8, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
          <thead>
            <tr style={{ background: '#f9fafb', borderBottom: '2px solid #e5e7eb', textAlign: 'left' }}>
              <th style={{ padding: '12px 16px' }}>Name</th><th style={{ padding: '12px 16px' }}>SKU</th>
              <th style={{ padding: '12px 16px' }}>Qty</th><th style={{ padding: '12px 16px' }}>Selling Price</th>
              <th style={{ padding: '12px 16px' }}>Low Stock</th><th style={{ padding: '12px 16px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p._id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '12px 16px' }}>{p.name}</td>
                <td style={{ padding: '12px 16px', color: '#6b7280' }}>{p.sku}</td>
                <td style={{ padding: '12px 16px', fontWeight: 600 }}>{p.quantityOnHand}</td>
                <td style={{ padding: '12px 16px' }}>${p.sellingPrice?.toFixed(2) || '0.00'}</td>
                <td style={{ padding: '12px 16px' }}>
                  {p.quantityOnHand <= (p.lowStockThreshold ?? 5)
                    ? <span style={{ background: '#fee2e2', color: '#b91c1c', padding: '2px 8px', borderRadius: 12, fontSize: 12, fontWeight: 600 }}>Low</span>
                    : <span style={{ color: '#10b981', fontSize: 12 }}>OK</span>}
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <Link to={`/products/edit/${p._id}`} style={{ color: '#2563eb', textDecoration: 'none', fontSize: 13 }}>Edit</Link>
                    <button onClick={() => { setAdjusting(p._id); setAdjValue(''); }} style={{ background: 'none', border: 'none', color: '#059669', cursor: 'pointer', fontSize: 13 }}>Adjust</button>
                    <button onClick={() => handleDelete(p._id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: 13 }}>Delete</button>
                  </div>
                  {adjusting === p._id && (
                    <div style={{ marginTop: 8, display: 'flex', gap: 6, alignItems: 'center' }}>
                      <input type="number" placeholder="+/- qty" value={adjValue} onChange={e => setAdjValue(e.target.value)} style={{ width: 80, padding: 4, border: '1px solid #d1d5db', borderRadius: 4, fontSize: 13 }} />
                      <input placeholder="Note" value={adjNote} onChange={e => setAdjNote(e.target.value)} style={{ width: 120, padding: 4, border: '1px solid #d1d5db', borderRadius: 4, fontSize: 13 }} />
                      <button onClick={() => handleAdjust(p._id)} style={{ background: '#059669', color: '#fff', border: 'none', padding: '4px 10px', borderRadius: 4, cursor: 'pointer', fontSize: 12 }}>Save</button>
                      <button onClick={() => setAdjusting(null)} style={{ background: '#e5e7eb', border: 'none', padding: '4px 10px', borderRadius: 4, cursor: 'pointer', fontSize: 12 }}>Cancel</button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={6} style={{ padding: 24, textAlign: 'center', color: '#6b7280' }}>No products found.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Products;
