import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaHeart } from "react-icons/fa"; // using react-icons

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "http://localhost:5000/auth/logout"; // logs out server
  };

  const goHome = () => {
    navigate("/"); // navigate to home
  };

  return (
    <nav style={navStyle}>
      <div style={logoContainerStyle} onClick={goHome}>
        <img src="/images/yoi.jpeg" alt="Yoi Icon" style={iconStyle} />
        <h1 style={logoStyle}>Yoi Media</h1>
      </div>

      <div style={navLinksStyle}>
        <Link to="/" style={linkStyle}>Home</Link>

        {token ? (
          <>
            <Link to="/wishlist" style={iconLinkStyle}>
              <FaHeart size={22} />
            </Link>
            <button onClick={handleLogout} style={buttonStyle}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" style={buttonStyle}>
            Login with Google
          </Link>
        )}
      </div>
    </nav>
  );
}

// Navbar Styles
const navStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 30px",
  backgroundColor: "#ff6600",
  color: "white",
};

const logoContainerStyle = {
  display: "flex",
  alignItems: "center",
  cursor: "pointer",
};

const iconStyle = {
  width: "35px",
  height: "35px",
  marginRight: "10px",
  border: "2px solid white",
  borderRadius: "10px",
};

const logoStyle = {
  fontSize: "22px",
  fontWeight: "bold",
  margin: 0,
};

const navLinksStyle = {
  display: "flex",
  alignItems: "center",
  gap: "15px",
};

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "bold",
};

const iconLinkStyle = {
  color: "white",
  display: "flex",
  alignItems: "center",
  textDecoration: "none",
  marginRight: "10px",
};

const buttonStyle = {
  backgroundColor: "white",
  color: "#ff6600",
  border: "none",
  padding: "8px 15px",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
};

export default Navbar;
