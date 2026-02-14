import "./Reset.css"
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import api from "../api";

export default function ResetPassword() {
  const nav = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const [form, setForm] = useState({
    email,
    otp: "",
    newPassword: ""
  });

  const [error, setError] = useState("");

  const reset = async () => {
    try {
      await api.post("/auth/reset", form);

      alert("Password updated successfully");

      nav("/login");

    } catch (err) {
      setError(err.response?.data || "Invalid OTP");
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Reset Password</h2>

        {error && <p className="error">{error}</p>}

        <input value={form.email} disabled />

        <input
          placeholder="Enter OTP"
          onChange={e =>
            setForm({ ...form, otp: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="New Password"
          onChange={e =>
            setForm({ ...form, newPassword: e.target.value })
          }
        />

        <button onClick={reset}>Reset Password</button>
      </div>
    </div>
  );
}
