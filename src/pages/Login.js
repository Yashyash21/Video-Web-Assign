import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login({ setToken }) {
  const [form, setForm] = useState({ email: "", phone: "", password: "" });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const r = await axios.post("http://127.0.0.1:8000/auth/login", form);
      const token = r.data.access_token;
      localStorage.setItem("token", token);
      setToken(token);
      setMsg("Login successful! Redirecting...");
      setTimeout(() => navigate("/"), 800);
    } catch (err) {
      setMsg(err.response?.data?.detail || err.message);
    }
  };

  return (
    <div className="card shadow p-4">
      <h3 className="text-center mb-3">Login</h3>
      {msg && <div className="alert alert-info">{msg}</div>}
      <form onSubmit={submit}>
        <input name="email" value={form.email} onChange={change} placeholder="Email" className="form-control mb-3" />
        <input name="phone" value={form.phone} onChange={change} placeholder="Phone (optional)" className="form-control mb-3" />
        <input name="password" type="password" value={form.password} onChange={change} placeholder="Password" className="form-control mb-3" />
        <button type="submit" className="btn btn-primary w-100">Login</button>
      </form>
    </div>
  );
}
