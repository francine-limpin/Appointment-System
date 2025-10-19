import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function TopNav() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <nav className="navbar">
      <Link className="nav-link" to="/">Home</Link>
      <Link className="nav-link" to="/about">About</Link>
      <Link className="nav-link" to="/services">Services</Link>
      <Link className="nav-link" to="/contactUs">Contact</Link>
      {user && (
        <button
          className="nav-link"
          onClick={() => { logout(); navigate('/'); }}
          style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
        >
          Logout
        </button>
      )}
    </nav>
  );
}


