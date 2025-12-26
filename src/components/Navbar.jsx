import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg px-4">
      <Link className="navbar-brand fw-bold text-white" to="/">
        VeteranConnect
      </Link>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto align-items-center">
          
          <li className="nav-item">
            <Link className="nav-link text-white" to="/">
              Home
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link text-white" to="/events">
              Events
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link text-white" to="/login">
              Login
            </Link>
          </li>

          <li className="nav-item ms-2">
            <Link className="btn btn-light btn-sm" to="/signup">
              Sign Up
            </Link>
          </li>

        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
