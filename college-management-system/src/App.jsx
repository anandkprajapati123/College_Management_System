import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";


import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Academics from "./pages/Academics";
import Campus from "./pages/Campus";
import Placements from "./pages/Placements";
import Fees from "./pages/Fees";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function App() {
  // login simulation state (frontend-only)
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("abes_user")) || null);

  const handleLogin = (profile) => {
    setUser(profile);
    localStorage.setItem("abes_user", JSON.stringify(profile));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("abes_user");
  };

  return (
    <>
      <Navbar user={user} onLogout={handleLogout} />
      {/* page wrapper ensures content sits below fixed navbar */}
      <main className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/campus" element={<Campus />} />
          <Route path="/placements" element={<Placements />} />
          <Route path="/fees" element={<Fees />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/register" element={<Register onRegister={handleLogin} />} />
          <Route path="/dashboard" element={<Dashboard user={user} />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
