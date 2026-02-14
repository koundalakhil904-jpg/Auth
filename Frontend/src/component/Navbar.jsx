import "./Navbar.css";
import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = useNavigate();

  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    nav("/login");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">Login And Register</h2>


      <div
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className={`nav-links ${menuOpen ? "show" : ""}`}>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>

        {!token ? (
          <div
            className="dropdown"
            onClick={() => setOpen(!open)}
          >
            Login ▾
            {open && (
              <div className="dropdown-menu">
                <NavLink to="/login">Login</NavLink>
                <NavLink to="/forgot">Forgot Password</NavLink>
                <NavLink to="/">Register</NavLink>
              </div>
            )}
          </div>
        ) : (
          <button className="logout" onClick={logout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
