import api from "../api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Forgot() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const nav = useNavigate();

  const send = async () => {
    try {
      if (!email) {
        setError("Email required");
        return;
      }

      await api.post("/auth/forgot", { email });

      alert("OTP sent! Check console");

      // ✅ redirect to reset page with email
      nav("/reset", { state: { email } });

    } catch (err) {
      setError(err.response?.data || "Error");
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Forgot Password</h2>

        {error && <p className="error">{error}</p>}

        <input
          placeholder="Enter your email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <button onClick={send}>Send OTP</button>
      </div>
    </div>
  );
}
