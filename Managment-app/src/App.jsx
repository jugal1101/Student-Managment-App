import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import React, { useState, useEffect } from "react";

import Login from "./components/login";
import HomePage from "./components/HomePage";
import StudentsList from "./components/StudentsList";
import StudentForm from "./components/StudentForm"; // <- Single form for add/edit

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
        {/* Login Page */}
        <Route
          path="/"
          element={
            !user ? (
              <Login onLoginSuccess={handleLoginSuccess} />
            ) : (
              <Navigate to="/home" />
            )
          }
        />

        {/* Home Dashboard */}
        <Route
          path="/home"
          element={
            user ? (
              <HomePage user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* Students List */}
        <Route
          path="/students"
          element={user ? <StudentsList /> : <Navigate to="/" />}
        />

        {/* Add Student */}
        <Route
          path="/add-student"
          element={user ? <StudentForm /> : <Navigate to="/" />}
        />

        {/* Edit Student */}
        <Route
          path="/edit-student/:id"
          element={user ? <StudentForm /> : <Navigate to="/" />}
        />

        {/* Fallback: Redirect unknown routes */}
        <Route path="*" element={<Navigate to={user ? "/home" : "/"} />} />
      </Routes>
    </Router>
  );
}
