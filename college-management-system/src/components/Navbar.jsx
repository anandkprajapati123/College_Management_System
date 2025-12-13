import React from "react";
import { Link } from "react-router-dom";

export default function Navbar({ user, onLogout }) {
  return (
    <header className="navbar">
      <div className="nav-left">
        <img src="/public/images/abes-logo.png" alt="ABES" className="brand-logo" onError={(e)=>{e.target.style.display='none'}}/>
        <div className="brand-title">ABES Engineering College</div>
      </div>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/academics">Academics</Link>
        <Link to="/campus">Campus</Link>
        <Link to="/placements">Placements</Link>
        <Link to="/fees">Fees</Link>
        <Link to="/services">Services</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/contact">Contact</Link>

        <div className="user-area">
          {user ? (
            <>
              <Link to="/dashboard" style={{color:"white"}}>Dashboard</Link>
              <button className="btn" onClick={onLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
