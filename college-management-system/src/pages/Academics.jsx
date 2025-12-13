import React from "react";
import { abes } from "../data/abesData";

export default function Academics(){
  return (
    <div className="container">
      <div className="page-hero">
        <h1>Academics</h1>
        <p className="lead">Departments, programs and research centers.</p>
      </div>

      <div className="section-cards">
        {abes.academics.map((d,idx)=>(
          <div key={idx} className="card">
            <h3>{d.title}</h3>
            <p>{d.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
