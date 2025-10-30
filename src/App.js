import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from "./components/Navbar";
// importing all pages
import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import ChangePassword from "./pages/ChangePassword";
import AdminDashboard from "./pages/AdminDashboard";
import UserManagement from "./pages/UserManagement";
import PrivateRoute from "./components/PrivateRoute";
import AddExpense from "./pages/AddExpense";
import ViewExpenses from "./pages/ViewExpenses";
import EditExpense from "./pages/EditExpense";
import Dashboard from "./pages/Dashboard";


function App() {
  return (
    <Router>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          {/* Authenticated */}
          <Route path="/change-password" element={
            <PrivateRoute>
              <ChangePassword />
            </PrivateRoute>
          }/>

          {/* Admin-only routes */}
          <Route path="/admin" element={
            <PrivateRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </PrivateRoute>
          }/>
          <Route path="/admin/users" element={
            <PrivateRoute allowedRoles={["admin"]}>
              <UserManagement />
            </PrivateRoute>
          }/>
          <Route path="/add-expense" element={
              <PrivateRoute>
                <AddExpense />
              </PrivateRoute>
            }/>
            <Route path="/view-expenses" element={
              <PrivateRoute>
                <ViewExpenses />
              </PrivateRoute>
            }/>
            <Route
            path="/edit-expense/:id"
            element={
              <PrivateRoute>
                <EditExpense />
              </PrivateRoute>
            }
          />
            <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />

          {/* Not-authorized page (simple) */}
          <Route path="/not-authorized" element={<div className="alert alert-danger">Not authorized</div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
