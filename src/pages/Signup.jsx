import React from "react";
import "./Auth.css";

const Signup = () => {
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

        <h5 className="auth-heading">Create Your Account</h5>

        <input type="text" placeholder="Full name" />
        <input type="email" placeholder="Email address" />
        <input type="password" placeholder="Password" />
        <input type="password" placeholder="Confirm password" />

        <div className="auth-btn-row">
          <button className="auth-btn primary">Sign Up</button>
          <button className="auth-btn secondary">Login</button>
        </div>

      </div>
    </div>
  );
};

export default Signup;
