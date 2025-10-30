import React, { useState, useEffect } from "react";
import API from "../api";
import { useNavigate, useParams } from "react-router-dom";

function EditExpense() {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "",
    description: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchExpense = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await API.get(`/expenses/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFormData(res.data);
      } catch (err) {
        setMessage("Failed to load expense.");
      }
    };
    fetchExpense();
  }, [id]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await API.put(`/expenses/${id}`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage("Expense updated successfully!");
      setTimeout(() => navigate("/view-expenses"), 1000);
    } catch (err) {
      setMessage("Failed to update expense.");
    }
  };

  return (
    <div className="col-md-6 offset-md-3">
      <h3 className="text-center mb-4">Edit Expense</h3>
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
        <button className="btn btn-primary w-100">Update Expense</button>
      </form>
      {message && <p className="text-center mt-3 text-info">{message}</p>}
    </div>
  );
}

export default EditExpense;
