import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Products from "./components/Products";
import Categories from "./components/Categories";
import Suppliers from "./components/Suppliers";
import banner1 from "./assets/banner1.jpg";

// Komponen Dashboard khusus untuk halaman root
function Dashboard() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: "40px",
        marginTop: "40px",
        flexWrap: "wrap",
      }}
    >
      {/* Gambar Banner */}
      <img
        src={banner1}
        alt="Banner"
        style={{
          width: "800px",
          borderRadius: "16px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
        }}
      />

      {/* Stylish Card */}
      <div
        style={{
          background: "linear-gradient(135deg, #4ac252ff, #19ff47ff)",
          padding: "25px 30px",
          borderRadius: "20px",
          boxShadow: "0 15px 35px rgba(0,0,0,0.12)",
          maxWidth: "320px",
          fontFamily: "'Poppins', sans-serif",
          transition: "transform 0.3s, box-shadow 0.3s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-5px)";
          e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.2)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.12)";
        }}
      >
        <h3 style={{ textAlign: "center", marginBottom: "20px", color: "#333" }}>
          Kontak Kami
        </h3>
        <p style={{ marginBottom: "12px" }}>
          <span role="img" aria-label="phone">📞</span> <strong>No. Telp:</strong> 087844560934
        </p>
        <p style={{ marginBottom: "12px" }}>
          <span role="img" aria-label="email">✉️</span> <strong>Email:</strong> followphone25@gmail.com
        </p>
        <p style={{ marginBottom: "12px" }}>
          <span role="img" aria-label="instagram">📷</span> <strong>Instagram:</strong> @followphonesmg
        </p>
        <p>
          <span role="img" aria-label="location">📍</span> <strong>Alamat:</strong> alan Untung Surapati No.191, Kalipancur, Semarang Barat, Kalipancur, Ngaliyan, Kalipancur, Kec. Ngaliyan, Kota Semarang, Jawa Tengah 50143
        </p>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/suppliers" element={<Suppliers />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;