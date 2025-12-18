import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="nav-left">
        <span className="logo">☎ Follow Phone Cell</span>
      </div>

      <div className="nav-menu">
        <Link to="/products" className={isActive("/products") ? "active" : ""}>
          Produk
        </Link>
        <Link to="/categories" className={isActive("/categories") ? "active" : ""}>
          Kategori
        </Link>
        <Link to="/suppliers" className={isActive("/suppliers") ? "active" : ""}>
          Supplier
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
