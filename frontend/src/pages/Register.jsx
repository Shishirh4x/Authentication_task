import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      // Logic remains identical
      await axios.post("http://localhost:3000/api/auth/register", {
        name,
        email,
        password
      });

      alert("Registered. Check your Mail for verification link.");
      navigate("/");

    } catch (err) {
      alert(err.response?.data?.message || "Register failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-[-10%] right-[-10%] w-[45%] h-[45%] rounded-full bg-emerald-900/20 blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[45%] h-[45%] rounded-full bg-green-900/20 blur-[120px]" />

      <form 
        onSubmit={handleRegister} 
        className="relative z-10 backdrop-blur-2xl bg-white/5 border border-white/10 p-10 rounded-3xl w-full max-w-md shadow-2xl"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
            Create Account
          </h2>
          <p className="text-gray-400 mt-2">Join us to get started with your profile</p>
        </div>

        <div className="space-y-5">
          {/* Name Input */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5 ml-1">Full Name</label>
            <input
              type="text"
              placeholder="John Doe"
              className="w-full p-3 bg-gray-900/40 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all shadow-inner"
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5 ml-1">Email Address</label>
            <input
              type="email"
              placeholder="name@example.com"
              className="w-full p-3 bg-gray-900/40 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all shadow-inner"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5 ml-1">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full p-3 bg-gray-900/40 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all shadow-inner"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 p-3.5 rounded-xl font-bold text-white shadow-lg shadow-green-900/30 hover:from-green-400 hover:to-emerald-500 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 mt-4">
            Register Now
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 text-center">
          <p className="text-gray-400">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/")}
              className="text-green-400 font-semibold cursor-pointer hover:underline underline-offset-4"
            >
              Sign In
            </span>
          </p>
        </div>
      </form>
    </div>
  );
}