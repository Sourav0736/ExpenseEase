import React, { useState } from "react";
import API from "../api";

function AddExpense() {
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "",
    description: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await API.post("/expenses", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage("Expense added successfully!");
      setFormData({ title: "", amount: "", category: "", description: "" });
    } catch (error) {
      setMessage("Failed to add expense.");
    }
  };

  return (
    <div className="col-md-6 offset-md-3">
      <h3 className="text-center mb-4">Add Expense</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group mb-3">
          <label>Title</label>
          <input
            type="text"
            name="title"
            className="form-control"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group mb-3">
          <label>Amount</label>
          <input
            type="number"
            name="amount"
            className="form-control"
            value={formData.amount}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group mb-3">
          <label>Category</label>
          <input
            type="text"
            name="category"
            className="form-control"
            value={formData.category}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group mb-3">
          <label>Description</label>
          <textarea
            name="description"
            className="form-control"
            value={formData.description}
            onChange={handleChange}
          />
        </div>
        <button className="btn btn-success w-100">Add Expense</button>
      </form>
      {message && <p className="text-center mt-3 text-info">{message}</p>}
    </div>
  );
}

export default AddExpense;
