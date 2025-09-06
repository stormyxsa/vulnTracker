import React, { useState } from "react";
import { useAuth } from "../auth";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setErr(null);
    try {
      await login(email, password);
      nav("/");
    } catch (e) {
      setErr("Invalid credentials");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 bg-white p-6 rounded-2xl shadow border">
      <h1 className="text-2xl font-semibold">Login</h1>
      <form onSubmit={submit} className="mt-4 flex flex-col gap-3">
        <input className="border rounded-xl p-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="border rounded-xl p-2" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        {err && <div className="text-red-600 text-sm">{err}</div>}
        <button className="mt-2 bg-gray-900 text-white rounded-xl py-2">Sign in</button>
      </form>
      <p className="text-sm text-gray-600 mt-3">No account? <Link to="/register" className="underline">Register</Link></p>
    </div>
  );
}
