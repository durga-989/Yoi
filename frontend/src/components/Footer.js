// client/src/components/Footer.js
import React from "react";

export default function Footer() {
  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        <div>
          <h3 style={titleStyle}>Yoi Media</h3>
          <p style={textStyle}>
            Find the best services, restaurants, hotels, and more near you.
          </p>
        </div>

        <div>
          <h4 style={subtitleStyle}>Quick Links</h4>
          <ul style={listStyle}>
            <li><a href="/" style={linkStyle}>Home</a></li>
            <li><a href="/domain/restaurants" style={linkStyle}>Restaurants</a></li>
            <li><a href="/domain/hotels" style={linkStyle}>Hotels</a></li>
            <li><a href="/login" style={linkStyle}>Login / Register</a></li>
          </ul>
        </div>

        <div>
          <h4 style={subtitleStyle}>Contact</h4>
          <p style={textStyle}>📞 +91 98765 43210</p>
          <p style={textStyle}>✉️ support@yoimedia.com</p>
        </div>
      </div>

      <div style={bottomBar}>
        <p style={{ margin: 0, fontSize: "14px" }}>
          © {new Date().getFullYear()} Yoi Media. All rights reserved.
        </p> 
      </div>
    </footer>
  );
}

const footerStyle = {
  backgroundColor: "#ff6600",
  color: "white",
  marginTop: "40px",
};

const containerStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "30px",
  padding: "40px 20px",
  maxWidth: "1000px",
  margin: "0 auto",
};

const titleStyle = {
  fontSize: "22px",
  marginBottom: "10px",
};

const subtitleStyle = {
  fontSize: "18px",
  marginBottom: "8px",
  borderBottom: "1px solid rgba(255,255,255,0.5)",
  paddingBottom: "4px",
};

const textStyle = {
  fontSize: "14px",
  lineHeight: "1.6",
};

const listStyle = {
  listStyle: "none",
  padding: 0,
  margin: 0,
};

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "14px",
  display: "block",
  margin: "5px 0",
  transition: "opacity 0.3s",
};

const bottomBar = {
  borderTop: "1px solid rgba(255,255,255,0.3)",
  padding: "10px 20px",
  textAlign: "center",
};
