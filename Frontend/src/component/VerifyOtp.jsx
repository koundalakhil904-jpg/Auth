import "./verify.css"
import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function VerifyOtp() {
  const nav = useNavigate();

  const [form, setForm] = useState({
    email: "",
    otp: ""
  });

  const [error, setError] = useState("");

  const verify = async () => {
    try {
      if (!form.email || !form.otp) {
        setError("All fields required");
        return;
      }

      await api.post("/auth/verify", form);

      alert("Account Verified ✅");
      nav("/login");

    } catch (err) {
      setError(err.response?.data || "Invalid OTP");
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Verify OTP</h2>

        {error && <p className="error">{error}</p>}

        <input
          placeholder="Email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />

        <input
          placeholder="Enter OTP"
          value={form.otp}
          onChange={e => setForm({ ...form, otp: e.target.value })}
        />

        <button onClick={verify}>Verify</button>
      </div>
    </div>
  );
}
