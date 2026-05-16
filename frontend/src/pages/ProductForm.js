import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createProduct, updateProduct, getProducts } from '../api/api';

const ProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const [form, setForm] = useState({
    name: '', sku: '', description: '', quantityOnHand: 0, costPrice: 0, sellingPrice: 0, lowStockThreshold: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) {
      getProducts().then(products => {
        const p = products.find(x => x._id === id);
        if (p) {
          setForm({
            name: p.name || '', sku: p.sku || '', description: p.description || '',
            quantityOnHand: p.quantityOnHand || 0, costPrice: p.costPrice || 0, sellingPrice: p.sellingPrice || 0,
            lowStockThreshold: p.lowStockThreshold !== null && p.lowStockThreshold !== undefined ? p.lowStockThreshold : ''
          });
        }
      }).catch(err => setError(err.message));
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const payload = {
        ...form,
        quantityOnHand: Number(form.quantityOnHand),
        costPrice: Number(form.costPrice),
        sellingPrice: Number(form.sellingPrice),
        lowStockThreshold: form.lowStockThreshold === '' ? null : Number(form.lowStockThreshold)
      };
      if (isEdit) await updateProduct(id, payload);
      else await createProduct(payload);
      navigate('/products');
    } catch (err) { setError(err.message); }
  };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', background: '#fff', padding: 28, borderRadius: 8, boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
      <h2 style={{ fontSize: 20, marginBottom: 20 }}>{isEdit ? 'Edit Product' : 'New Product'}</h2>
      {error && <div style={{ background: '#fee2e2', color: '#b91c1c', padding: 10, borderRadius: 4, marginBottom: 16, fontSize: 13 }}>{error}</div>}
      <form onSubmit={handleSubmit}>
        {[
          { label: 'Name', name: 'name', type: 'text', required: true },
          { label: 'SKU', name: 'sku', type: 'text', required: true },
          { label: 'Description', name: 'description', type: 'text' },
          { label: 'Quantity on Hand', name: 'quantityOnHand', type: 'number' },
          { label: 'Cost Price', name: 'costPrice', type: 'number' },
          { label: 'Selling Price', name: 'sellingPrice', type: 'number' },
          { label: 'Low Stock Threshold', name: 'lowStockThreshold', type: 'number', placeholder: 'Leave empty to use global default' },
        ].map(field => (
          <div key={field.name} style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 13, marginBottom: 4, fontWeight: 500 }}>{field.label}{field.required && ' *'}</label>
            <input type={field.type} name={field.name} required={field.required} placeholder={field.placeholder || ''} value={form[field.name]} onChange={handleChange} style={{ width: '100%', padding: 10, border: '1px solid #d1d5db', borderRadius: 4 }} />
          </div>
        ))}
        <div style={{ display: 'flex', gap: 10 }}>
          <button type="submit" style={{ flex: 1, padding: 12, background: '#2563eb', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontWeight: 600 }}>{isEdit ? 'Update Product' : 'Create Product'}</button>
          <button type="button" onClick={() => navigate('/products')} style={{ padding: 12, background: '#e5e7eb', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
