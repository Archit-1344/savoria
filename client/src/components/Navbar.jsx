import "../styles/navbar.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const navigate = useNavigate();

const [isLoggedIn, setIsLoggedIn] = useState(
  localStorage.getItem("isLoggedIn") === "true"
);

useEffect(() => {
  const updateLogin = () => {
    setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
  };

  window.addEventListener("storage", updateLogin);

  return () => {
    window.removeEventListener("storage", updateLogin);
  };
}, []);
  return (
    <nav className="navbar">
      <div className="logo">Savoria OS</div>

      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/reservation">Reservations</Link>
      </div>

      {isLoggedIn ? (
  <button
    className="login-btn"
    onClick={() => {
      localStorage.removeItem("isLoggedIn");
      navigate("/login");
      window.location.reload();
    }}
  >
    👤 Manager | Logout
  </button>
) : (
  <Link to="/login">
    <button className="login-btn">
      Login
    </button>
  </Link>
)}
    </nav>
  );
}

export default Navbar;