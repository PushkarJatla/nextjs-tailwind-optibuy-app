"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaUser, FaEnvelope, FaLock } from 'react-icons/fa';
import { ToastContainer, toast } from 'react-toastify';
import Link from 'next/link';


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
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-green-100 flex items-center justify-center px-4">

      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md border border-green-100">

        <Link href="/" className="inline-flex items-center gap-1 text-sm text-emerald-600 hover:text-emerald-800 mb-4 transition">
          ← Go Back
        </Link>

        <h2 className="text-2xl font-bold text-center text-emerald-700 mb-6">
          Create Your Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name */}
          <div className="flex items-center border border-green-200 rounded-xl px-4 py-2 focus-within:ring-2 focus-within:ring-emerald-400 transition">
            <FaUser className="text-emerald-500 mr-3" />
            <input
              name="name"
              type="text"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full outline-none bg-transparent placeholder:text-gray-400"
            />
          </div>

          {/* Email */}
          <div className="flex items-center border border-green-200 rounded-xl px-4 py-2 focus-within:ring-2 focus-within:ring-emerald-400 transition">
            <FaEnvelope className="text-emerald-500 mr-3" />
            <input
              name="email"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full outline-none bg-transparent placeholder:text-gray-400"
            />
          </div>

          {/* Password */}
          <div className="flex items-center border border-green-200 rounded-xl px-4 py-2 focus-within:ring-2 focus-within:ring-emerald-400 transition">
            <FaLock className="text-emerald-500 mr-3" />
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full outline-none bg-transparent placeholder:text-gray-400"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded-full font-medium transition-all duration-300 ${loading
              ? "bg-emerald-300 cursor-not-allowed"
              : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-md hover:shadow-lg"
              }`}
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already registered?{" "}
          <a
            href="/login"
            className="text-emerald-600 font-medium hover:underline"
          >
            Login here
          </a>
        </p>

      </div>

      <ToastContainer />
    </div>
  );

}