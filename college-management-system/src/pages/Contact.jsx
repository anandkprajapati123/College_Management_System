import React from "react";

export default function Contact(){
  return (
    <div className="container">
      <div className="page-hero">
        <h1>Contact Us</h1>
        <p className="lead">Reach out to ABES Engineering College</p>
      </div>

      <div style={{maxWidth:700, margin:"0 auto"}}>
        <div className="card">
          <h3>Address</h3>
          <p>NH-24, Delhi-Hapur Bypass, Ghaziabad, Uttar Pradesh, India</p>
          <h3>Phone</h3>
          <p>+91-xxx-xxxxxxx</p>
          <h3>Email</h3>
          <p>info@abes.ac.in</p>
        </div>
      </div>
    </div>
  );
}
