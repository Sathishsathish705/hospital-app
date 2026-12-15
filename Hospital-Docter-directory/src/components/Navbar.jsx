import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import './nav.css';
function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div id="div">
    <nav className="navbar">
      {/*  <strong>DOCTORS</strong> */ }
      <div>
        <span className="badge">{user.username} · {user.role}</span>
        <button className="secondary" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
    </div>
  );
}

export default Navbar