import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product, updateQuantity }){
  const subtotal = Number(product.price) * Number(product.quantity);

  return (
    <div className={`card ${product.quantity < 5 ? "low-stock" : ""}`}>
      <img src={product.image} alt={product.name} className="product-img" />
      <div className="card-body">
        <h4><Link to={`/product/${product.id}`}>{product.name}</Link></h4>
        <p className="category">{product.category}</p>
        <p>₱{Number(product.price).toFixed(2)}</p>
        <p>Qty: {product.quantity}</p>
        <p>Subtotal: ₱{subtotal.toFixed(2)}</p>

        <div className="card-actions">
          <button onClick={() => updateQuantity(product.id, 1)}>+ Add</button>
          <button onClick={() => updateQuantity(product.id, -1)}>- Remove</button>
          <button><Link to={`/product/${product.id}`}>Details</Link></button>
        </div>

        {product.quantity < 5 && <div className="low-tag">Low Stock</div>}
      </div>
    </div>
  );
}
