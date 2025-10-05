import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function LoginForm({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const nav = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', { email, password });
      onLogin(data.token);
      nav('/');
    } catch (err) {
      setErr(err?.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="col-md-6 mx-auto">
      <h3>Login</h3>
      {err && <div className="alert alert-danger">{err}</div>}
      <form onSubmit={handle}>
        <div className="mb-2"><label>Email</label><input className="form-control" value={email} onChange={e => setEmail(e.target.value)} /></div>
        <div className="mb-2"><label>Password</label><input type="password" className="form-control" value={password} onChange={e => setPassword(e.target.value)} /></div>
        <button className="btn btn-primary">Login</button>
      </form>
    </div>
  );
}
