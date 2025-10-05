import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import ReportForm from './components/ReportForm';
import ReportList from './components/ReportList';
import { setAuthToken } from './services/api';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    setAuthToken(token);
  }, [token]);

  const handleLogin = (token) => {
    setToken(token);
    localStorage.setItem('token', token);
    setAuthToken(token);
  };

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem('token');
    setAuthToken(null);
  };

  return (
    <BrowserRouter>
      <Navbar onLogout={handleLogout} />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={token ? <ReportList /> : <Navigate to="/login" />} />
          <Route path="/login" element={<LoginForm onLogin={handleLogin} />} />
          <Route path="/register" element={<RegisterForm onRegister={handleLogin} />} />
          <Route path="/new-report" element={token ? <ReportForm /> : <Navigate to="/login" />} />
          <Route path="/reports" element={token ? <ReportList /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

