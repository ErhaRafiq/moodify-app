'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const router = useRouter();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (res.ok) {
      router.push("/login");
    } else {
      alert(data.error || "Failed to register");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white p-6">
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4 bg-gray-900 p-6 rounded-xl border border-green-400">
        <h2 className="text-2xl font-bold text-center">Sign Up</h2>
        <input name="name" placeholder="Name" className="w-full p-2 rounded" onChange={handleChange} />
        <input name="email" type="email" placeholder="Email" className="w-full p-2 rounded" onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" className="w-full p-2 rounded" onChange={handleChange} />
        <button type="submit" className="w-full bg-green-500 py-2 rounded text-black font-bold">Sign Up</button>
      </form>
    </div>
  );
}
