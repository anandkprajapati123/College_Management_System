import React from "react";
import { abes } from "../data/abesData";

export default function Campus(){
  return (
    <div className="container">
      <div className="page-hero">
        <h1>Campus</h1>
        <p className="lead">Green, secure and tech-enabled campus in Ghaziabad.</p>
      </div>

      <div className="gallery">
        {abes.campusImages.map((src,i)=>(
          <img key={i} src={src} alt={`campus-${i}`} />
        ))}
      </div>
    </div>
  );
}
