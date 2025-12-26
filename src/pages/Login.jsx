import React from "react";
import "./Auth.css";

const Login = () => {
  return (
    <div className="auth-page">
      <div className="auth-card">

        {/* LOGO */}
        <div className="auth-logo">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 64 64"
            width="48"
            height="48"
          >
            <circle cx="32" cy="32" r="30" fill="#0D4C92" />
            <polygon
              points="32,8 38,26 58,26 42,38 48,56 32,44 16,56 22,38 6,26 26,26"
              fill="#FFD700"
            />
          </svg>
        </div>

        <h5 className="auth-heading">Login to VeteranConnect</h5>

        {/* INPUTS */}
        <input type="email" placeholder="Email address" />
        <input type="password" placeholder="Password" />

        {/* OPTIONS */}
        <div className="auth-options">
          <label className="remember">
            <input type="checkbox" />
            <span className="remember-text">Remember me</span>
          </label>
          <span className="auth-link">Forgot password?</span>
        </div>

        {/* BUTTON ROW */}
        <div className="auth-btn-row">
          <button className="auth-btn secondary">Create Account</button>
        </div>

        <div className="auth-btn-row">
          <button className="auth-btn google">Login with Google</button>
          <button className="auth-btn org">Login with Organization</button>
        </div>

      </div>
    </div>
  );
};

export default Login;
