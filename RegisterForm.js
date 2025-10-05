import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function RegisterForm({ onRegister }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('lecturer');
  const [err, setErr] = useState('');
  const nav = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/register', { name, email, password, role });
      onRegister(data.token);
      nav('/');
    } catch (err) {
      setErr(err?.response?.data?.message || 'Register failed');
    }
  };

  return (
    <div className="col-md-6 mx-auto">
      <h3>Register</h3>
      {err && <div className="alert alert-danger">{err}</div>}
      <form onSubmit={handle}>
        <div className="mb-2"><label>Name</label><input className="form-control" value={name} onChange={e=>setName(e.target.value)} /></div>
        <div className="mb-2"><label>Email</label><input className="form-control" value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <div className="mb-2"><label>Password</label><input type="password" className="form-control" value={password} onChange={e=>setPassword(e.target.value)} /></div>
        <div className="mb-2"><label>Role</label>
          <select className="form-select" value={role} onChange={e => setRole(e.target.value)}>
            <option value="lecturer">Lecturer</option>
            <option value="prl">PRL</option>
            <option value="pl">PL</option>
            <option value="student">Student</option>
          </select>
        </div>
        <button className="btn btn-success">Register</button>
      </form>
    </div>
  );
}
