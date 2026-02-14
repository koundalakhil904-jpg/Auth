import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./component/Navbar";

import Register from "./component/Register";
import VerifyOtp from "./component/VerifyOtp";
import Login from "./component/Login";
import Dashboard from "./component/Dashboard";
import ForgotPassword from "./component/ForgotPassword";
import ResetPassword from "./component/ResetPassword";
import About from "./component/About";
import Contact from "./component/Contact";

import "./component/index.css";


// 🔐 Protected Route
function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");

  return token ? children : <Navigate to="/login" />;
}


export default function App() {
  return (
    <BrowserRouter>

      {/* ===== Navbar visible on all pages ===== */}
      <Navbar />

      {/* ===== Routes ===== */}
      <Routes>

        {/* Home = Register */}
        <Route path="/" element={<Register />} />

        <Route path="/verify" element={<VerifyOtp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot" element={<ForgotPassword />} />
        <Route path="/reset" element={<ResetPassword />} />

        {/* Extra pages */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* 🔐 Protected dashboard */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}
