import React from "react";
import { abes } from "../data/abesData";


export default function Gallery(){
  return (
    <div className="container">
      <div className="page-hero"><h1>Gallery</h1></div>
      <div className="gallery">
        {abes.campusImages.map((src,i)=>(
          <img key={i} src={src} alt={`g-${i}`} />
        ))}
      </div>
    </div>
  );
}
