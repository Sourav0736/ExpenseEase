import React from "react";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <div className="container mt-4">
      <h2>Admin Dashboard</h2>
      <p>Welcome to admin panel. Use the options below to manage users and site data.</p>
      <Link to="/admin/users" className="btn btn-primary me-2">Manage Users</Link>
      <Link to="/" className="btn btn-secondary">Home</Link>
    </div>
  );
};

export default AdminDashboard;
