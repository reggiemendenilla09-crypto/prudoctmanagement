import React, { useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductList({ products, updateQuantity }){
  const [categoryFilter, setCategoryFilter] = useState("All");

  const categories = ["All", ...Array.from(new Set(products.map(p => p.category)))];

  const filtered = categoryFilter === "All" ? products : products.filter(p => p.category === categoryFilter);

  return (
    <div className="product-list">
      <div className="controls">
        <label>
          Filter:
          <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
      </div>

      <div className="cards">
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} updateQuantity={updateQuantity} />
        ))}
      </div>
    </div>
  );
}
