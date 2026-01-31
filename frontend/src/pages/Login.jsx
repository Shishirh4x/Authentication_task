import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/api/auth/login", {
        email,
        password
      });

      localStorage.setItem("token", res.data.token);
      navigate("/profile");

    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-950 to-gray-800 text-gray-100 p-4">
      <form 
        onSubmit={handleLogin} 
        className="bg-gray-900 p-10 rounded-xl shadow-2xl max-w-md w-full border border-gray-700 space-y-5"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-indigo-400">
          Welcome Back
        </h2>

        <div>
          <label htmlFor="email-input" className="block text-sm font-medium text-gray-400 mb-1">
            Email Address
          </label>
          <input
            id="email-input"
            type="email"
            placeholder="your@example.com"
            className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg 
                       focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 
                       placeholder-gray-500 text-white transition-colors duration-200"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="password-input" className="block text-sm font-medium text-gray-400 mb-1">
            Password
          </label>
          <input
            id="password-input"
            type="password"
            placeholder="********"
            className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg 
                       focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 
                       placeholder-gray-500 text-white transition-colors duration-200"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button 
          type="submit" 
          className="w-full bg-indigo-600 p-3 rounded-lg font-semibold text-lg 
                     hover:bg-indigo-700 active:bg-indigo-800 transition-all duration-200 
                     shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-900"
        >
          Sign In
        </button>

        <p className="text-base mt-6 text-gray-500 text-center">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-indigo-400 hover:text-indigo-300 font-medium cursor-pointer 
                       transition-colors duration-200"
          >
            Register here
          </span>
        </p>
      </form>
    </div>
  );
}