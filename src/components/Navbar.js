import React from "react";
import { Link, useNavigate } from "react-router-dom";
//Displays navigation links like Home, Dashboard, Add Expense, Logout.

//Changes dynamically based on login status.
const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">ExpenseEase</Link>
        <div>
          {!user && (
            <>
              <Link className="btn btn-outline-light mx-2" to="/register">Register</Link>
              <Link className="btn btn-outline-light" to="/login">Login</Link>
            </>
          )}
          {user && (
            <>
              <span className="text-light me-2">Hello, {user.username}</span>
              <Link className="btn btn-outline-light me-2" to="/">Home</Link>
              <Link className="btn btn-outline-light me-2" to="/dashboard">Dashboard</Link>
              <Link className="btn btn-outline-light me-2" to="/add-expense">Add Expense</Link>
              <Link className="btn btn-outline-light me-2" to="/view-expenses">My Expenses</Link>

              {user.role === "admin" && <Link className="btn btn-warning me-2" to="/admin">Admin</Link>}
              <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
