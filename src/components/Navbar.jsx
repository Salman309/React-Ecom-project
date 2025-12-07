
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import "./Navbar.css"; 

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  const handleLogout = async () => {
    await logout();
    nav("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link className="nav-logo" to="/">MyApp</Link>

        <Link className="nav-link" to="/">Home</Link>
        <Link className="nav-link" to="/dashboard">Dashboard</Link>
      </div>

      <div className="nav-right">
        {user ? (
          <>
            <span className="nav-user">
              Hi, {user.displayName || user.email}
            </span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="nav-link" to="/login">Login</Link>
            <Link className="nav-link" to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
