import React, { useState, useMemo } from "react";
import { Routes, Route } from "react-router-dom";
import defaultProducts from "./data/defaultProducts";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import AddProduct from "./components/AddProduct";
import Cart from "./components/Cart";

function App() {
  const [products, setProducts] = useState(defaultProducts);

  // Add a new product
  const addProduct = (newProduct) => {
    setProducts((prev) => [
      { ...newProduct, id: "p" + Date.now() },
      ...prev,
    ]);
  };

  // Update quantity (increase/decrease)
  const updateQuantity = (id, delta) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, quantity: Math.max(0, p.quantity + delta) } : p
      )
    );
  };

  // Compute total price
  const total = useMemo(() => {
    return products.reduce((sum, p) => sum + p.price * p.quantity, 0);
  }, [products]);

  // Compute total cart items
  const cartCount = useMemo(() => {
    return products.reduce((sum, p) => sum + p.quantity, 0);
  }, [products]);

  return (
    <div>
      <Navbar cartCount={cartCount} /> {/* pass cart count to Navbar */}

      <main className="container" style={{ display: "flex", gap: "20px" }}>
        {/* Main routes */}
        <div style={{ flex: 3 }}>
          <Routes>
            <Route
              path="/"
              element={
                <ProductList
                  products={products}
                  updateQuantity={updateQuantity}
                />
              }
            />
            <Route
              path="/product/:id"
              element={
                <ProductDetail
                  products={products}
                  updateQuantity={updateQuantity}
                />
              }
            />
            <Route path="/add" element={<AddProduct addProduct={addProduct} />} />
            <Route
              path="/cart"
              element={
                <Cart products={products} updateQuantity={updateQuantity} />
              }
            />
          </Routes>
        </div>

        {/* Cart summary sidebar */}
        <aside
          className="cart-summary"
          style={{
            flex: 1,
            border: "1px solid #ccc",
            borderRadius: "5px",
            padding: "5px",
            height: "fit-content",
          }}
        >
          <h3>Cart Summary</h3>
          <p>Total Items: {cartCount}</p>
          <p>Total Price: ₱{total.toFixed(2)}</p>
        </aside>
      </main>
    </div>
  );
}

export default App;
