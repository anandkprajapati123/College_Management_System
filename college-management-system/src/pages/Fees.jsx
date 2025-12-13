import React from "react";
import { abes } from "../data/abesData";

export default function Fees(){
  return (
    <div className="container">
      <div className="page-hero">
        <h1>Fees Structure</h1>
        <p className="lead">Academic Year sample fees</p>
      </div>

      <div className="card table-wrap">
        <table className="fees-table">
          <thead><tr><th>Program</th><th>Tuition / Year</th><th>Hostel</th><th>Total</th></tr></thead>
          <tbody>
            {abes.fees.map((f, i)=>(
              <tr key={i}>
                <td>{f.program}</td>
                <td>{f.tuition}</td>
                <td>{f.hostel}</td>
                <td>{f.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
