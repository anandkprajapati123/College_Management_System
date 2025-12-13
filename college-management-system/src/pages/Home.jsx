import React from "react";
import { abes } from "../data/abesData";
import { Link } from "react-router-dom";

export default function Home(){
  return (
    <>
      <section className="hero" style={{ backgroundImage:`url(${abes.heroImage})` }}>
        <div className="hero-inner">
          <h1>Welcome to {abes.name}</h1>
          <p>{abes.tagline}</p>
          <div>
            <Link to="/about" className="btn gold">About the College</Link>
            <Link to="/dashboard" className="btn outline">Dashboard</Link>
          </div>
        </div>
      </section>

      <div className="container">
        <h2>Our Highlights</h2>
        <div className="section-cards">
          <div className="card">
            <h3>Strong Academics</h3>
            <p>Industry-aligned curriculum across multiple departments.</p>
          </div>
          <div className="card">
            <h3>Placement Support</h3>
            <p>Robust placement cell with extensive recruiter network.</p>
          </div>
          <div className="card">
            <h3>Modern Campus</h3>
            <p>Wi-Fi campus, labs, library and sports facilities.</p>
          </div>
        </div>
      </div>
    </>
  )
}
