import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    axios.get("http://localhost:3000/api/auth/profile", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then((res) => setUser(res.data))
      .catch(() => navigate("/"));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  if (!user) return (
    <div className="min-h-screen bg-[#0f172a] flex items-center justify-center">
      <div className="animate-pulse text-green-400 font-medium tracking-widest">LOADING PROFILE...</div>
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] relative overflow-hidden px-4">
      {/* Background Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-900/20 blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-green-900/20 blur-[120px]" />

      <div className="relative z-10 backdrop-blur-3xl bg-white/5 border border-white/10 p-10 rounded-[2rem] w-full max-w-md shadow-2xl overflow-hidden">
        {/* Top Decorative bar */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-green-500 to-emerald-500"></div>

        <div className="flex flex-col items-center mb-8">
          {/* Avatar with Outer Glow */}
          <div className="relative mb-5">
            <div className="absolute inset-0 bg-green-500 rounded-full blur-lg opacity-20"></div>
            <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-gray-800 to-gray-950 border-2 border-white/10 flex items-center justify-center text-3xl font-black text-green-400 shadow-2xl">
              {user.name?.charAt(0).toUpperCase()}
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-white tracking-tight">{user.name}</h2>
          <p className="text-emerald-500/80 font-medium text-sm mt-1">{user.email}</p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 gap-4 mb-8">
          <div className="bg-white/5 border border-white/5 p-4 rounded-2xl flex justify-between items-center">
            <span className="text-gray-400 text-sm">Account Status</span>
            <span className="bg-green-500/10 text-green-400 text-xs font-bold px-3 py-1 rounded-full border border-green-500/20 uppercase tracking-tighter">
              Active
            </span>
          </div>

          <div className="bg-white/5 border border-white/5 p-4 rounded-2xl flex justify-between items-center">
            <span className="text-gray-400 text-sm">Access Level</span>
            <span className="text-white font-semibold text-sm">Verified User</span>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full bg-gradient-to-r from-rose-600/80 to-red-700/80 hover:from-rose-500 hover:to-red-600 p-4 rounded-2xl text-white font-bold transition-all duration-300 shadow-lg shadow-red-900/20 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
          </svg>
          Sign Out
        </button>
      </div>
    </div>
  );
}