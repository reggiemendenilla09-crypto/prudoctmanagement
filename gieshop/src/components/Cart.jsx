import React from "react";
import { Link } from "react-router-dom";

export default function Cart({ products, updateQuantity }) {

  // Only show products that have quantity > 0
  const cartItems = products.filter(p => p.quantity > 0);

  // Total price
  const total = cartItems.reduce((sum, p) => sum + (p.price * p.quantity), 0);

  return (
    <div className="cart-page">

      <h2>🛒 Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />

              <div className="cart-info">
                <h3>{item.name}</h3>
                <p>Price: ₱{item.price.toFixed(2)}</p>
                <p>Quantity: {item.quantity}</p>
                <p>Subtotal: ₱{(item.price * item.quantity).toFixed(2)}</p>

                <div className="cart-actions">
                  <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                </div>
              </div>
            </div>
          ))}

          <h2 className="cart-total">Total: ₱{total.toFixed(2)}</h2>
          <button className="checkout-btn">Checkout</button>
        </>
      )}

      <Link to="/" className="back-btn">← Back to Products</Link>
    </div>
  );
}
