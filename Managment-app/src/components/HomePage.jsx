import React from 'react';
import { Link } from 'react-router-dom';
import './home.css';

export default function HomePage({ user, onLogout }) {
  return (
    <div className="home-container">
      <nav className="navbar">
        <h2>Student Management System</h2>
        <div className="nav-right">
          <p>Welcome, {user.email}</p>
          <button className="btn logout-btn" onClick={onLogout}>Logout</button>
        </div>
      </nav>

      <header className="homepage-header">
        <h1>Manage Students Effortlessly</h1>
        <p>Your all-in-one platform for student records and updates.</p>

        <div className="central-actions">
          <Link className="central-card" to="/students">View Students</Link>
          <Link className="central-card" to="/add-student">Add New Student</Link>
        </div>
      </header>
    </div>
  );
}
