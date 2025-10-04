import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import ProtectedRoute from "./ProtectedRoute";
import { Provider } from "react-redux";
import store from "../src/features/store";
export default function App() {
  return (
    <Provider store={store}>
    <Router>
      <Routes>
       
        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
  path="/user/:id"
  element={
    <ProtectedRoute role="admin">
      <UserDashboard />
    </ProtectedRoute>
  }
/>

        <Route
          path="/user"
          element={
            <ProtectedRoute role="user">
              <UserDashboard />
            </ProtectedRoute>
          }
        />

     
        <Route path="*" element={<LoginPage />} />
      </Routes>
    </Router>
    </Provider>
  );
}

/*
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import ProtectedRoute from "./ProtectedRoute";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

       
        <Route
          path="/user/:id?"
          element={
            <ProtectedRoute role="user">
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}
*/