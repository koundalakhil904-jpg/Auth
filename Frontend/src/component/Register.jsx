import "./Register.css"
import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const nav = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    username: "",
    password: ""
  });

  const [error, setError] = useState("");

  const submit = async () => {
    try {
      await api.post("/auth/register", form);

      alert("OTP sent to email");

      nav("/verify");

    } catch (err) {
      console.log(err);
      setError(err.response?.data || "Register failed");
    }
  };

  return (
    <div className="page">
      <div className="card">

        <h2>Register</h2>

        {error && <p className="error">{error}</p>}

        <input placeholder="First"
          onChange={e=>setForm({...form, firstName:e.target.value})}/>

        <input placeholder="Last"
          onChange={e=>setForm({...form, lastName:e.target.value})}/>

        <input placeholder="Email"
          onChange={e=>setForm({...form, email:e.target.value})}/>

        <input placeholder="Username"
          onChange={e=>setForm({...form, username:e.target.value})}/>

        <input type="password" placeholder="Password"
          onChange={e=>setForm({...form, password:e.target.value})}/>

        <button onClick={submit}>Register</button>

      </div>
    </div>
  );
}

