import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        <span className="logo-icon">💼</span>
        <span className="logo-text">JobHunt<span className="logo-accent">AI</span></span>
      </Link>
      <div className="nav-links">
        <Link to="/jobs" className={`nav-link ${location.pathname === "/jobs" ? "active" : ""}`}>Find Jobs</Link>
        <Link to="/saved" className={`nav-link ${location.pathname === "/saved" ? "active" : ""}`}>
          Saved Jobs
        </Link>
      </div>
    </nav>
  );
}
