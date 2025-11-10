import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Kontak from "./pages/Kontak";
import Login from "./pages/Login";

function App() {
  return (
    <div>
      {/* Navbar tetap di atas */}
      <nav
        style={{
          display: "flex",
          gap: "20px",
          padding: "10px",
          background: "#eee",
          borderRadius: "5px",
          justifyContent: "center",
          position: "fixed",
          top: "0",
          left: "0",
          width: "100%",
        }}
      >
        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
        <Link to="/kontak">Kontak</Link>
        <Link to="/login">Login</Link>
      </nav>

      {/* Konten agak ke tengah atas */}
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start", // agar konten di atas
          alignItems: "center",
          textAlign: "center",
          paddingTop: "150px", // jarak dari atas navbar
        }}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/kontak" element={<Kontak />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
