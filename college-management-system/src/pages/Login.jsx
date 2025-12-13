import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ onLogin }){
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const handleSubmit = (e)=>{
    e.preventDefault();
    // demo validation
    if(!username || !password){ alert("Enter credentials"); return; }
    const profile = { username, email: `${username}@abes.ac.in`, role: username==="admin" ? "Administrator" : "Student" };
    onLogin && onLogin(profile);
    nav("/dashboard");
  };

  return (
    <div className="page-center">
      <div className="card" style={{maxWidth:420, margin:"0 auto"}}>
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Username" style={{width:"100%", padding:10, margin:"10px 0"}}/>
          <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" style={{width:"100%", padding:10, margin:"10px 0"}}/>
          <div style={{display:"flex", gap:10, justifyContent:"flex-end"}}>
            <button className="btn gold" type="submit">Login</button>
          </div>
        </form>
      </div>
    </div>
  );
}
