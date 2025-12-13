import React, { useEffect, useState } from "react";

export default function Dashboard({ user }){
  const [stats, setStats] = useState({ students:0, faculty:0, placements:0 });

  useEffect(()=>{
    const targetS=8000, targetF=150, targetP=500;
    const dur=1500;
    const start = performance.now();
    const step = (t)=> {
      const prog = Math.min((t-start)/dur,1);
      setStats({
        students: Math.floor(prog*(targetS)),
        faculty: Math.floor(prog*(targetF)),
        placements: Math.floor(prog*(targetP))
      });
      if(prog<1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  },[]);

  if(!user) {
    return (
      <div className="page-center">
        <h2>Please login to view dashboard</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-hero">
        <h1>Welcome, {user.username}</h1>
        <p className="lead">Your dashboard overview</p>
      </div>

      <div className="section-cards">
        <div className="card"><h3>Total Students</h3><p style={{fontSize:28,fontWeight:700}}>{stats.students}</p></div>
        <div className="card"><h3>Total Faculty</h3><p style={{fontSize:28,fontWeight:700}}>{stats.faculty}</p></div>
        <div className="card"><h3>Placements</h3><p style={{fontSize:28,fontWeight:700}}>{stats.placements}</p></div>
      </div>
    </div>
  );
}
