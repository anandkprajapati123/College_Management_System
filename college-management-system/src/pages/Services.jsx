import React from "react";

export default function Services(){
  return (
    <div className="container">
      <div className="page-hero">
        <h1>Student Services</h1>
        <p className="lead">Library, counselling, placements, labs and more.</p>
      </div>

      <div className="section-cards">
        <div className="card"><h3>Library</h3><p>Extensive digital and physical collections.</p></div>
        <div className="card"><h3>Hostel & Mess</h3><p>Secure and comfortable accommodation options.</p></div>
        <div className="card"><h3>Counselling</h3><p>Career and personal counselling services.</p></div>
      </div>
    </div>
  );
}
