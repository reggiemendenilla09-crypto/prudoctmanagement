import React from "react";
import { Link } from "react-router-dom";

export default function Navbar({ cartCount }) {
  return (
    <nav className="gieshop-navbar">

      {/* LEFT - LOGO */}
      <div className="gieshop-left">
        <div className="logo-box">🛍</div>
        <span className="logo-text">GieShop</span>
      </div>

      {/* CENTER - SEARCH */}
      <div className="gieshop-center">
        <input type="text" placeholder="Search products in GieShop..." />
        <button className="search-btn">🔍</button>
      </div>

      {/* RIGHT - BUTTONS */}
      <div className="gieshop-right">
        <Link to="/" className="nav-btn">Products</Link>
        <Link to="/add" className="nav-btn add-btn">Add Product</Link>

        <Link to="/cart" className="cart-btn">
          🛒 Cart
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </Link>
        

      </div>

    </nav>
  );
}
