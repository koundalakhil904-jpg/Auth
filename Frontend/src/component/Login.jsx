import "./index.css"
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function Login() {
  const nav = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const [error, setError] = useState("");

  const login = async () => {
    try {
      const res = await api.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);

      nav("/dashboard");
    } catch (err) {
      setError(err.response?.data || "Login failed");
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Login</h2>

        {error && <p className="error">{error}</p>}

        <input
          placeholder="Username"
          value={form.username}
          onChange={e => setForm({...form, username: e.target.value})}
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={e => setForm({...form, password: e.target.value})}
        />

        <button onClick={login}>Login</button>

        <p className="switch-text">
          <Link to="/forgot">Forgot Password?</Link>
        </p>

        <p className="switch-text">
          New user? <Link to="/">Register</Link>
        </p>
      </div>
    </div>
  );
}
