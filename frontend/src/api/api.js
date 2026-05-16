const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const getToken = () => localStorage.getItem('token');

const fetchWithAuth = async (url, options = {}) => {
  const token = getToken();
  const res = await fetch(`${API_URL}${url}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  if (res.status === 401) {
    localStorage.removeItem('token');
    window.location.href = '/login';
    return;
  }
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Something went wrong');
  return data;
};

export const signup = (body) => fetchWithAuth('/auth/signup', { method: 'POST', body: JSON.stringify(body) });
export const login = (body) => fetchWithAuth('/auth/login', { method: 'POST', body: JSON.stringify(body) });
export const getProducts = () => fetchWithAuth('/products');
export const createProduct = (body) => fetchWithAuth('/products', { method: 'POST', body: JSON.stringify(body) });
export const updateProduct = (id, body) => fetchWithAuth(`/products/${id}`, { method: 'PUT', body: JSON.stringify(body) });
export const deleteProduct = (id) => fetchWithAuth(`/products/${id}`, { method: 'DELETE' });
export const adjustStock = (id, body) => fetchWithAuth(`/products/${id}/adjust`, { method: 'PATCH', body: JSON.stringify(body) });
export const getDashboard = () => fetchWithAuth('/dashboard');
export const getSettings = () => fetchWithAuth('/settings');
export const updateSettings = (body) => fetchWithAuth('/settings', { method: 'PUT', body: JSON.stringify(body) });
