import React from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function ProductDetail({ products, updateQuantity }){
  const { id } = useParams();
  const navigate = useNavigate();
  const p = products.find(x => x.id === id);

  if(!p) return <div>Product not found. <button onClick={() => navigate(-1)}>Go back</button></div>;

  return (
    <div className="product-detail">
      <img src={p.image} alt={p.name} />
      <div className="detail-info">
        <h2>{p.name}</h2>
        <p><strong>Category:</strong> {p.category}</p>
        <p><strong>Price:</strong> ₱{Number(p.price).toFixed(2)}</p>
        <p><strong>Quantity:</strong> {p.quantity}</p>
        <p><strong>Subtotal:</strong> ₱{(p.price * p.quantity).toFixed(2)}</p>
        <p><strong>Spec:</strong> {p.spec}</p>
        <p><strong>Description:</strong> {p.description}</p>
        <p><strong>Rating:</strong> {p.rating}</p>

        <div className="detail-actions">
          <button onClick={() => updateQuantity(p.id, 1)}>Add Quantity</button>
          <button onClick={() => updateQuantity(p.id, -1)}>Reduce Quantity</button>
          <button onClick={() => navigate(-1)}>Back</button>
        </div>

        {p.quantity < 5 && <div className="low-tag large">Low Stock</div>}
      </div>
    </div>
  );
}
