import React from "react";

export default function Footer(){
  return (
    <footer className="footer">
      <div style={{maxWidth:1100, margin:"0 auto"}}>
        © {new Date().getFullYear()} ABES Engineering College — Demo College Management System
      </div>
    </footer>
  );
}
