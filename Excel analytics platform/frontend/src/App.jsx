import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AdminPanel from "./pages/AdminPanel";
import UploadExcel from "./pages/UploadExcel";
import ChartHistory from "./pages/ChartHistory";
import SalesInsights from "./pages/SalesInsights";
import UploadHistory from "./pages/UploadHistory";
import UserProfile from "./pages/UserProfile";

import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";
import AdminRoute from "./components/AdminRoute";  // ✅ IMPORT THIS

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      <Navbar />

      <ToastContainer position="top-right" autoClose={3000} />

      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Normal Authenticated Routes */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/upload-excel"
          element={
            <PrivateRoute>
              <UploadExcel />
            </PrivateRoute>
          }
        />

        <Route
          path="/chart-history"
          element={
            <PrivateRoute>
              <ChartHistory />
            </PrivateRoute>
          }
        />

        <Route
          path="/sales-insights"
          element={
            <PrivateRoute>
              <SalesInsights />
            </PrivateRoute>
          }
        />

        <Route
          path="/upload-history"
          element={
            <PrivateRoute>
              <UploadHistory />
            </PrivateRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <UserProfile />
            </PrivateRoute>
          }
        />

        {/* 🔐 ADMIN ONLY ROUTE */}
        <Route
  path="/admin"
  element={
    <AdminRoute>
      <AdminPanel />
    </AdminRoute>
  }
/>

        {/* Default */}
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </>
  );
}

export default App;