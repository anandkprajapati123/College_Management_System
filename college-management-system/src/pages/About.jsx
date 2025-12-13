import React from "react";
import { abes } from "../data/abesData";

export default function About(){
  return (
    <div className="container page-hero">
      <h1>About {abes.name}</h1>
      <p style={{maxWidth:900, margin:"18px auto"}}>{abes.about}</p>
      <div style={{display:"flex", gap:20, marginTop:20, flexWrap:"wrap", justifyContent:"center"}}>
        <img src={abes.campusImages[0]} alt="campus" style={{width:320, borderRadius:8}}/>
        <img src={abes.campusImages[1]} alt="campus2" style={{width:320, borderRadius:8}}/>
      </div>
    </div>
  )
}
