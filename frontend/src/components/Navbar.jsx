import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <span className="logo-icon">🔎</span> LostLink
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/lost">Lost Items</Link>
        <Link to="/found">Found Items</Link>
      </div>

      <div className="nav-buttons">
        <Link to="/login" className="login-btn">
          Login
        </Link>
        <Link to="/register" className="signup-btn">
          Sign Up
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;