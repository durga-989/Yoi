import React from "react";

function Login() {
  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:5000/auth/google";
  };

  return (
    <div style={container}>
      <div style={card}>
        <h2 style={title}>Welcome Back</h2>
        <button onClick={handleGoogleLogin} style={buttonStyle}>
          Continue with Google
        </button>
      </div>
    </div>
  );
}

const container = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  minHeight: "80vh",
  backgroundColor: "#f9f9f9",
};

const card = {
  backgroundColor: "white",
  padding: "40px 30px",
  borderRadius: "10px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
  width: "100%",
  maxWidth: "400px",
  textAlign: "center",
};

const title = {
  marginBottom: "20px",
  color: "#ff6600",
};

const buttonStyle = {
  backgroundColor: "#4285F4",
  color: "white",
  border: "none",
  padding: "12px 20px",
  borderRadius: "6px",
  fontSize: "16px",
  cursor: "pointer",
};

export default Login;
