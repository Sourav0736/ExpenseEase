import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";
import API from "../api";

function ViewExpenses() {
  const [expenses, setExpenses] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const fetchExpenses = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await API.get("/expenses", {
        headers: { Authorization: `Bearer ${token}` },//JWT token is stored locally for authorization
      });
      setExpenses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this expense?")) return;
    try {
      const token = localStorage.getItem("token");
      await API.delete(`/expenses/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage("Expense deleted successfully!");
      fetchExpenses();
    } catch (err) {
      setMessage("Failed to delete expense.");
    }
  };

  const filtered = expenses.filter((exp) =>
    exp.title.toLowerCase().includes(search.toLowerCase()) ||
    exp.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h3 className="text-center mb-3">Your Expenses</h3>

      <input
        type="text"
        placeholder="Search by title or category..."
        className="form-control mb-3"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {message && <p className="text-center text-info">{message}</p>}

      <table className="table table-striped table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Title</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Date</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length > 0 ? (
            filtered.map((exp) => (
              <tr key={exp._id}>
                <td>{exp.title}</td>
                <td>₹{exp.amount}</td>
                <td>{exp.category}</td>
                <td>{new Date(exp.date).toLocaleDateString()}</td>
                <td>{exp.description}</td>
                <td>
                <Link to={`/edit-expense/${exp._id}`} className="btn btn-warning btn-sm me-2">
                    Edit
                </Link>
                <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(exp._id)}
                >
                    Delete
                </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center">
                No expenses found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ViewExpenses;
