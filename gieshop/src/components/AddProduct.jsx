import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddProduct({ addProduct }){
  const [form, setForm] = useState({
    image: "",
    name: "",
    category: "",
    description: "",
    spec: "",
    rating: "",
    price: "",
    quantity: ""
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    const errs = {};
    Object.keys(form).forEach(k => {
      if (String(form[k]).trim() === "") errs[k] = "Required";
    });
    // numeric checks
    if (form.price && isNaN(Number(form.price))) errs.price = "Must be a number";
    if (form.quantity && (isNaN(Number(form.quantity)) || Number(form.quantity) < 0)) errs.quantity = "Must be a non-negative number";
    if (form.rating && (isNaN(Number(form.rating)) || Number(form.rating) < 0 || Number(form.rating) > 5)) errs.rating = "0-5";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    addProduct({
      image: form.image,
      name: form.name,
      category: form.category,
      description: form.description,
      spec: form.spec,
      rating: Number(form.rating),
      price: Number(form.price),
      quantity: Number(form.quantity),
    });
    navigate("/");
  };

  return (
    <form className="add-product" onSubmit={handleSubmit}>
      <h2>Add New Product</h2>
      <label>Image URL<input name="image" value={form.image} onChange={handleChange} /></label>
      {errors.image && <div className="err">{errors.image}</div>}
      <label>Name<input name="name" value={form.name} onChange={handleChange} /></label>
      {errors.name && <div className="err">{errors.name}</div>}
      <label>Category<input name="category" value={form.category} onChange={handleChange} /></label>
      {errors.category && <div className="err">{errors.category}</div>}
      <label>Description<textarea name="description" value={form.description} onChange={handleChange} /></label>
      {errors.description && <div className="err">{errors.description}</div>}
      <label>Specification<input name="spec" value={form.spec} onChange={handleChange} /></label>
      {errors.spec && <div className="err">{errors.spec}</div>}
      <label>Rating (0-5)<input name="rating" value={form.rating} onChange={handleChange} /></label>
      {errors.rating && <div className="err">{errors.rating}</div>}
      <label>Price<input name="price" value={form.price} onChange={handleChange} /></label>
      {errors.price && <div className="err">{errors.price}</div>}
      <label>Quantity<input name="quantity" value={form.quantity} onChange={handleChange} /></label>
      {errors.quantity && <div className="err">{errors.quantity}</div>}

      <div className="form-actions">
        <button type="submit">Add Product</button>
      </div>
    </form>
  );
}
