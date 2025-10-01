// src/App.jsx
import { useNavigate } from "react-router-dom";
import ZeroStageLogo from "./assets/zerostage-logo.png"; // ✅ ensure logo exists

export default function App() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex flex-col items-center justify-center text-gray-900 relative overflow-hidden">

      {/* Floating Logo */}
      <div className="absolute top-6 left-6 flex items-center gap-2">
        <img src={ZeroStageLogo} alt="ZeroStage Logo" className="h-12 w-12" />
        <span className="font-bold text-2xl text-blue-700">ZeroStage</span>
      </div>

      {/* Background Glow */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-50"></div>

      {/* Main Content */}
      <div className="text-center z-10 max-w-2xl px-6">
        <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-gray-900">
          🚀 Step Into the Future with <span className="text-blue-600">ZeroStage</span>
        </h1>
        <p className="mt-6 text-lg text-gray-600">
          Unlock personalized <span className="font-semibold">career</span> and <span className="font-semibold">entrepreneurship</span> journeys powered by AI.
          ZeroStage analyzes your strengths, creativity, and ambitions to guide you towards the path where you’ll thrive.
        </p>

        {/* Call-to-Action */}
        <button
          onClick={() => navigate("/login")}
          className="mt-10 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl shadow-lg hover:scale-105 transition text-lg font-medium"
        >
          Get Started →
        </button>
      </div>

      {/* Footer */}
      <div className="absolute bottom-6 text-sm text-gray-500">
        © {new Date().getFullYear()} ZeroStage · Shaping Your Next Big Leap
      </div>
    </div>
  );
}
