import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, setAuthToken } from '../api';

export default function Register({ onRegister }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/auth/register', form);
      const login = await api.post('/auth/login', { email: form.email, password: form.password });
      setAuthToken(login.data.token);
      if (onRegister) onRegister();
      navigate('/tasks', { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="card register-card">
      <h2>Create your account</h2>
      <form onSubmit={submit} className="form-grid">
        <input placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        {error && <div className="error">{error}</div>}
        <button type="submit">Register</button>
      </form>
      <div className="muted">Have an account? <Link to="/login">Login</Link></div>
    </div>
  );
}


