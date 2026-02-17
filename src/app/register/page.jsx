"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaUser, FaEnvelope, FaLock } from 'react-icons/fa'; // icons
import { ToastContainer, toast } from 'react-toastify';


export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const router = useRouter();
  const [loading, setLoading] = useState(false);


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch('/api/register', {
      method: 'POST',
      body: JSON.stringify(form),
      headers: { 'Content-Type': 'application/json' },
    });

    if (res.ok) {
      toast.success("Registered successfully! Please login.");
      router.push('/login');
    } else {
      toast.error("Registration failed. Try again.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-500 via-emerald-600 to-teal-700 px-4">

      <div className="backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-2xl p-8 w-full max-w-md text-white">

        <h2 className="text-3xl font-bold text-center mb-6">Create Account 🚀</h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name */}
          <div className="relative">
            <FaUser className="absolute top-3 left-3 text-white/70" />
            <input
              name="name"
              type="text"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-3 py-2 bg-white/20 placeholder-white/70 text-white rounded-lg outline-none focus:ring-2 focus:ring-white transition"
            />
          </div>

          {/* Email */}
          <div className="relative">
            <FaEnvelope className="absolute top-3 left-3 text-white/70" />
            <input
              name="email"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-3 py-2 bg-white/20 placeholder-white/70 text-white rounded-lg outline-none focus:ring-2 focus:ring-white transition"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <FaLock className="absolute top-3 left-3 text-white/70" />
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-3 py-2 bg-white/20 placeholder-white/70 text-white rounded-lg outline-none focus:ring-2 focus:ring-white transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded-lg font-semibold transition-all duration-300 ${loading
              ? "bg-white/40 cursor-not-allowed"
              : "bg-white text-emerald-700 hover:bg-emerald-100"
              }`}
          >
            {loading ? "Registering..." : "Register"}
          </button>

        </form>

        <p className="mt-6 text-center text-sm text-white/80">
          Already have an account?{" "}
          <a href="/login" className="underline font-medium">
            Login
          </a>
        </p>

      </div>

      <ToastContainer />
    </div>
  );

}