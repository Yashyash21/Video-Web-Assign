import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    device_id: "",
    country: "",
    state: "",
    city: "",
    address: "",
    password: ""
  });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://127.0.0.1:8000/auth/signup", form);
      setMsg("Signup successful! Redirecting...");
      setTimeout(() => navigate("/login"), 1000);
    } catch (err) {
      setMsg(err.response?.data?.detail || err.message);
    }
  };

  return (
    <div className="card shadow p-4">
      <h3 className="text-center mb-3">Signup</h3>
      {msg && <div className="alert alert-info">{msg}</div>}
      <form onSubmit={submit}>
        {Object.keys(form).map((f) => (
          <input key={f} name={f} value={form[f]} onChange={change} placeholder={f} className="form-control mb-3" required />
        ))}
        <button type="submit" className="btn btn-success w-100">Signup</button>
      </form>
    </div>
  );
}
