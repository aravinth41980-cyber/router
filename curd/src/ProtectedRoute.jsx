import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem("accessToken");
  const userRole = localStorage.getItem("userRole");

  // If not logged in → redirect to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // If role is required but doesn’t match → redirect
  if (role && userRole !== role) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
