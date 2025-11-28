import React from "react";
import { useNavigate } from "react-router-dom";
// import "./Navbar.css";

export default function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    if (onLogout) onLogout();
    navigate("/");
  };

  return (
    <nav className="nav">
      <h2 className="logo">Student Manager</h2>

      <div className="nav-right">
        <span className="user">{user?.email}</span>
        <button type="button" onClick={logout} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
  );
}
