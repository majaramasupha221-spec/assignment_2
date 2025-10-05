import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar({ onLogout }) {
  const token = localStorage.getItem('token');
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <Link className="navbar-brand" to="/">LUCT Reporting</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            {token ? (
              <>
                <li className="nav-item"><Link className="nav-link" to="/reports">Reports</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/new-report">New Report</Link></li>
                <li className="nav-item"><button className="btn btn-light btn-sm" onClick={onLogout}>Logout</button></li>
              </>
            ) : (
              <>
                <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/register">Register</Link></li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
