import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function VerifyEmail() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState("Verifying...");
  const [status, setStatus] = useState("loading"); // Added for visual feedback: 'loading', 'success', 'error'

  useEffect(() => {
    axios.get(`http://localhost:3000/api/auth/verify/${token}`)
      .then(() => {
        setMessage("Email verified. You can login now.");
        setStatus("success");
      })
      .catch(() => {
        setMessage("Invalid or expired token");
        setStatus("error");
      });
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] relative overflow-hidden px-4">
      {/* Background Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] rounded-full bg-emerald-900/10 blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] rounded-full bg-green-900/10 blur-[120px]" />

      <div className="relative z-10 backdrop-blur-2xl bg-white/5 border border-white/10 p-10 rounded-[2.5rem] w-full max-w-sm shadow-2xl text-center">
        
        {/* Animated Icon Container */}
        <div className="flex justify-center mb-8">
          {status === "loading" && (
            <div className="w-16 h-16 border-4 border-green-500/20 border-t-green-500 rounded-full animate-spin"></div>
          )}
          
          {status === "success" && (
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center border border-green-500/30">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}

          {status === "error" && (
            <div className="w-16 h-16 bg-rose-500/20 rounded-full flex items-center justify-center border border-rose-500/30">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
          )}
        </div>

        <h2 className={`text-xl font-bold mb-4 ${
          status === "success" ? "text-white" : status === "error" ? "text-rose-400" : "text-gray-400"
        }`}>
          {message}
        </h2>

        <p className="text-gray-400 text-sm mb-8">
          {status === "loading" 
            ? "We are authenticating your request with our servers..." 
            : status === "success" 
            ? "Your account is now fully activated and ready to use." 
            : "The link might be broken or has already been used."}
        </p>

        {status !== "loading" && (
          <button
            onClick={() => navigate("/")}
            className={`w-full p-3.5 rounded-xl font-bold text-white transition-all duration-300 shadow-lg hover:scale-[1.02] active:scale-[0.98] ${
              status === "success" 
              ? "bg-gradient-to-r from-green-500 to-emerald-600 shadow-green-900/20" 
              : "bg-gray-800 border border-gray-700 hover:bg-gray-700"
            }`}
          >
            {status === "success" ? "Go to Login" : "Back to Home"}
          </button>
        )}
      </div>
    </div>
  );
}