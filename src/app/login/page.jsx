"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);


  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    if (res.ok) {
      toast.success("Login Successful");
      router.push("/");
    } else {
      toast.error("Invalid email or password");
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
          Login to CompareWise
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div className="flex items-center border border-green-200 rounded-xl px-4 py-2 focus-within:ring-2 focus-within:ring-emerald-400 transition">
            <FaEnvelope className="text-emerald-500 mr-3" />
            <input
              type="email"
              placeholder="Email"
              className="w-full outline-none bg-transparent placeholder:text-gray-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="flex items-center border border-green-200 rounded-xl px-4 py-2 focus-within:ring-2 focus-within:ring-emerald-400 transition">
            <FaLock className="text-emerald-500 mr-3" />
            <input
              type="password"
              placeholder="Password"
              className="w-full outline-none bg-transparent placeholder:text-gray-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded-full font-medium transition-all duration-300 ${loading
              ? "bg-emerald-300 cursor-not-allowed"
              : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-md hover:shadow-lg"
              }`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Don’t have an account?{" "}
          <Link
            href="/register"
            className="text-emerald-600 font-medium hover:underline"
          >
            Register here
          </Link>
        </p>

      </div>

      <ToastContainer />
    </div>
  );

}
