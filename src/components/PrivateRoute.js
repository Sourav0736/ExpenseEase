import React from "react";
import { Navigate } from "react-router-dom";
//only accessibly by users having the admin role
const PrivateRoute = ({ children, allowedRoles = [] }) => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!token || !user) return <Navigate to="/login" replace />;

  // If allowedRoles is empty, allow any authenticated user.
  if (allowedRoles.length && !allowedRoles.includes(user.role)) {
    return <Navigate to="/not-authorized" replace />;
  }

  return children;
};
export default PrivateRoute;
