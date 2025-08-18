import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import "./index.css";
import Profile from "../UserProfile";
import NotificationBell from "../NotificationBell";

const Header = () => {
  
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  const handleLogout = () => {
    Cookies.remove("jwt_token");
    navigate("/login");
  };

  return (
    <header className="header-container">
      <div className="header-left">
        <Link to="/" className="header-title">
          Devs-Dairy
        </Link>
      </div>

      <nav className="header-nav">
        <Link to="/" className="nav-link">
          Home
        </Link>
        <Link to="/logs" className="nav-link">
          Logs
        </Link>
         {userId && <NotificationBell userId={userId} />}
        <Profile /> 
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </nav>
      
    </header>
  );
};

export default Header;
