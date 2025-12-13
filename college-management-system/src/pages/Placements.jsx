import React from "react";
import { abes } from "../data/abesData";

export default function Placements(){
  return (
    <div className="container">
      <div className="page-hero">
        <h1>Placements</h1>
        <p className="lead">Excellent recruiter network and student success stories.</p>
      </div>

      <div className="section-cards">
        <div className="card">
          <h3>Placement Highlights</h3>
          <p>Placement Rate: {abes.placements.rate}</p>
          <p>Top Recruiters: {abes.placements.topCompanies.join(", ")}</p>
        </div>
        <div className="card">
          <h3>Packages</h3>
          <p>Highest: {abes.placements.highestPackage}</p>
          <p>Average: {abes.placements.avgPackage}</p>
        </div>
      </div>
    </div>
  );
}
