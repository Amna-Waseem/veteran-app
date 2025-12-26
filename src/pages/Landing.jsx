import React from "react";
import { Link } from "react-router-dom";
import "./Landing.css";

const Landing = () => {
  return (
    <div className="landing-wrapper">

      {/* HERO */}
      <section className="hero">
        <h1 className="hero-title">VeteranConnect</h1>

        <p className="hero-text">
          A secure digital platform connecting veterans with trusted
          organizations, opportunities, and supportive communities.
        </p>

        <div className="hero-buttons">
          <Link to="/signup" className="landing-btn primary">
            Create Account
          </Link>

          <Link to="/login" className="landing-btn outline">
            Login
          </Link>
        </div>
      </section>

      {/* WHY */}
      <section className="section">
        <h3 className="section-title">Why VeteranConnect?</h3>

        <div className="grid">
          <div className="card">
            <h5>🎖️ Veteran-Focused</h5>
            <p>Designed specifically for veterans’ needs.</p>
          </div>

          <div className="card">
            <h5>🤝 Trusted Network</h5>
            <p>Verified veterans & organizations only.</p>
          </div>

          <div className="card">
            <h5>📈 Opportunities</h5>
            <p>Jobs, events, and community growth.</p>
          </div>
        </div>
      </section>

      {/* HOW */}
      <section className="section light">
        <h3 className="section-title">How It Works</h3>

        <div className="grid small">
          <div className="step">1️⃣ Sign Up</div>
          <div className="step">2️⃣ Connect</div>
          <div className="step">3️⃣ Participate</div>
          <div className="step">4️⃣ Grow</div>
        </div>
      </section>

    
     

    </div>
  );
};

export default Landing;
