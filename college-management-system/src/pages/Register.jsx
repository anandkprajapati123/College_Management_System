import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register({ onRegister }){
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const submit = (e)=>{ e.preventDefault();
    if(!username || !email || !password){ alert("Complete fields"); return; }
    const profile = { username, email, role:"Student" };
    onRegister && onRegister(profile);
    nav("/dashboard");
  };

  return (
    <div className="page-center">
      <div className="card" style={{maxWidth:480, margin:"0 auto"}}>
        <h2>Register</h2>
        <form onSubmit={submit}>
          <input placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} style={{width:"100%", padding:10, margin:"8px 0"}}/>
          <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} style={{width:"100%", padding:10, margin:"8px 0"}}/>
          <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:"100%", padding:10, margin:"8px 0"}}/>
          <div style={{display:"flex", justifyContent:"flex-end"}}>
            <button className="btn gold" type="submit">Register</button>
          </div>
        </form>
      </div>
    </div>
  );
}
