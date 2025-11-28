import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/login';
import HomePage from './components/HomePage';
import StudentsList from './components/StudentsList';
// import AddStudent from './components/AddStudent';
// import EditStudent from './components/EditStudent';
import React, { useState, useEffect } from 'react';

export default function App() {
  const [user, setUser] = useState(null);

  // Load user from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const handleLoginSuccess = (loggedUser) => {
    localStorage.setItem("user", JSON.stringify(loggedUser));
    setUser(loggedUser);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <Router>
      <Routes>
        {/* Login */}
        <Route
          path="/"
          element={!user ? <Login onLoginSuccess={handleLoginSuccess} /> : <Navigate to="/home" />}
        />

        {/* Home Dashboard */}
        <Route
          path="/home"
          element={user ? <HomePage user={user} onLogout={handleLogout} /> : <Navigate to="/" />}
        />

        {/* View Students */}
        <Route
          path="/students"
          element={user ? <StudentsList /> : <Navigate to="/" />}
        />

        {/* Add Student */}
        <Route
          path="/add-student"
          element={user ? <AddStudent /> : <Navigate to="/" />}
        />

        {/* Edit Student */}
        <Route
          path="/edit-student/:id"
          element={user ? <EditStudent /> : <Navigate to="/" />}
        />

        {/* Catch-all: redirect unknown routes to home or login */}
        <Route
          path="*"
          element={<Navigate to={user ? "/home" : "/"} />}
        />
      </Routes>
    </Router>
  );
}
