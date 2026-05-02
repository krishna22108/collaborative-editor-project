import React, { useState, useEffect } from "react";
import Editor from "./components/Editor";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from "./components/Login";

import Dashboard from "./components/Dashboard";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <ToastContainer autoClose={3000} style={{ zIndex: 9999 }} />{" "}
      <Routes>
        <Route path="/editor" element={<Editor />} />
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/view-documents" element={<Dashboard />} />
      </Routes>
    </div>
  );
}

export default App;
