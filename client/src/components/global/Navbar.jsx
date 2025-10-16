import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";
import { AuthContext } from "../../context/AuthContext";
import "../../styles/Navbar.css";

const Navbar = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();       // clear context + localStorage
    navigate("/");  // redirect to landing page
  };

  return (
    <nav className="navbar">
      <h1 className="navbar-logo">CollabHub</h1>
      <div className="navbar-buttons">
        <Link to="/dashboard">
          <button>Home</button>
        </Link>
        <Link to="/marketplace">
          <button>Marketplace</button>
        </Link>
        <Link to="/profile">
          <button>Profile</button>
        </Link>
        <button
          className="logout-btn"
          onClick={handleLogout}
          title="Logout"
        >
          <FaSignOutAlt />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
