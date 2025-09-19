import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    const hash = window.location.hash;
    const params = new URLSearchParams(hash.replace("#", ""));
    const token = params.get("token");

    if (token) {
      localStorage.setItem("token", token);
      alert("✅ Login successful!");
      navigate("/");
    } else {
      navigate("/login");
    }
  }, [navigate]);

  return <div>Signing you in...</div>;
}
