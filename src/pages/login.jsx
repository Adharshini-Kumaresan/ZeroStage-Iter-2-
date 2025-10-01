import { useNavigate } from "react-router-dom";
import { auth, googleProvider } from "../firebase";
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { useState, useEffect } from "react";
import Logo from "../assets/zerostage-logo.png"; // ✅ Import logo

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate("/test");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/test");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleRegister = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigate("/test");
    } catch (err) {
      setError(err.message);
    }
  };

  // ✅ Floating icons (books, bulbs, caps)
  const [icons, setIcons] = useState([]);
  useEffect(() => {
    const options = ["📚", "💡", "🎓"];
    const generated = Array.from({ length: 12 }).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 20 + 16,
      duration: Math.random() * 12 + 6,
      symbol: options[Math.floor(Math.random() * options.length)],
    }));
    setIcons(generated);
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* ✨ Bright Radial Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(90,0,150,0.7)_0%,rgba(0,0,0,1)_100%)]"></div>

      {/* ✨ Glowing Stage Light */}
      <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 w-[500px] h-[500px] bg-purple-500 rounded-full blur-3xl opacity-60 animate-pulse"></div>

      {/* ✨ Neon Perspective Grid Floor */}
      <div className="absolute inset-x-0 bottom-0 h-2/3 overflow-hidden">
        <div className="absolute inset-0 perspective">
          <div className="absolute inset-0 grid-floor"></div>
        </div>
      </div>

      {/* ✨ Parallax Student Silhouettes */}
      <div className="absolute inset-x-0 bottom-0 flex justify-center space-x-16">
        {/* Student 1 */}
        <svg className="w-20 h-40 animate-walk animate-parallax-fast">
          <defs>
            <linearGradient id="studentGradient1" gradientTransform="rotate(90)">
              <stop offset="0%" stopColor="#00f6ff" />
              <stop offset="100%" stopColor="#007bff" />
            </linearGradient>
          </defs>
          <path
            d="M32 10a11 11 0 110 22 11 11 0 010-22zm-10 26l20 2 6 28-6 20-8-14-8 14-6-18z"
            fill="url(#studentGradient1)"
            style={{ filter: "drop-shadow(0 0 8px #00f6ff)" }}
          />
        </svg>

        {/* Student 2 */}
        <svg className="w-18 h-36 animate-walk animate-parallax-mid delay-1000">
          <defs>
            <linearGradient id="studentGradient2" gradientTransform="rotate(90)">
              <stop offset="0%" stopColor="#ff8c00" />
              <stop offset="100%" stopColor="#ff004c" />
            </linearGradient>
          </defs>
          <path
            d="M32 12a10 10 0 110 20 10 10 0 010-20zm-8 26l16 2 8 26-6 22-6-10-10 10-6-20z"
            fill="url(#studentGradient2)"
            style={{ filter: "drop-shadow(0 0 8px #ff6b00)" }}
          />
        </svg>

        {/* Student 3 */}
        <svg className="w-14 h-28 animate-walk animate-parallax-slow delay-2000">
          <defs>
            <linearGradient id="studentGradient3" gradientTransform="rotate(90)">
              <stop offset="0%" stopColor="#a64eff" />
              <stop offset="100%" stopColor="#6a00ff" />
            </linearGradient>
          </defs>
          <path
            d="M32 8a12 12 0 110 24 12 12 0 010-24zm-6 30l18 2 6 26-10 20-8-12-8 12-6-18z"
            fill="url(#studentGradient3)"
            style={{ filter: "drop-shadow(0 0 8px #a64eff)" }}
          />
        </svg>
      </div>

      {/* ✨ Floating Icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {icons.map((icon, i) => (
          <span
            key={i}
            style={{
              top: `${icon.y}%`,
              left: `${icon.x}%`,
              fontSize: `${icon.size}px`,
              animation: `float ${icon.duration}s ease-in-out infinite alternate`,
            }}
            className="absolute text-white/80"
          >
            {icon.symbol}
          </span>
        ))}
      </div>

      {/* 💎 Glassmorphism Login Card */}
      <div className="relative w-full max-w-md backdrop-blur-xl bg-white/20 border border-white/30 rounded-2xl shadow-2xl p-8 z-10">
        {/* ✅ Logo */}
        <div className="flex justify-center mb-6">
          <img src={Logo} alt="App Logo" className="w-16 h-16 rounded-full shadow-md" />
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-center text-white drop-shadow-lg">
          Welcome Back
        </h2>
        <p className="text-white/80 text-center mt-1 mb-6">
          Ready to continue your journey?
        </p>

        {/* Google login */}
        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-2 border border-white/50 rounded-lg py-3 
                               text-white bg-white/10 backdrop-blur-md hover:bg-white/20 shadow-md transition-transform hover:scale-105"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
            className="w-5 h-5"
          />
          Continue with Google
        </button>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow h-px bg-white/30"></div>
          <span className="mx-2 text-sm text-white/60">
            or sign in with email
          </span>
          <div className="flex-grow h-px bg-white/30"></div>
        </div>

        {/* Email login form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm text-white/90 mb-1">
              Email address
            </label>
            <input
              type="email"
              placeholder="student@university.edu"
              className="w-full px-3 py-2 border rounded-lg bg-white/20 text-white placeholder-white/60 
                                       focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm text-white/90 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-3 py-2 border rounded-lg bg-white/20 text-white placeholder-white/60 
                                       focus:outline-none focus:ring-2 focus:ring-emerald-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-emerald-500 text-white py-3 rounded-lg font-medium 
                                   transform transition duration-200 shadow-lg hover:scale-105 hover:from-orange-500 hover:to-emerald-600"
          >
            Sign In
          </button>
        </form>

        {/* Error */}
        {error && (
          <p className="text-red-400 mt-4 text-sm text-center">{error}</p>
        )}

        {/* Footer */}
        <p className="mt-6 text-center text-white/80 text-sm">
          Don&apos;t have an account?{" "}
          <button
            type="button"
            onClick={handleRegister}
            className="text-emerald-300 font-medium hover:underline hover:scale-105 transition-transform"
          >
            Create your account
          </button>
        </p>
        <p className="text-xs text-center text-white/60 mt-2">
          Join thousands of students building their future
        </p>
      </div>
    </div>
  );
}

/* ✅ Extra CSS Animations */
const style = document.createElement("style");
style.innerHTML = `
/* Futuristic grid floor */
.perspective {
  perspective: 800px;
}
.grid-floor {
  background-image: 
    repeating-linear-gradient(to right, rgba(0,200,255,0.9) 0px, rgba(0,200,255,0.9) 2px, transparent 2px, transparent 80px),
    repeating-linear-gradient(to bottom, rgba(255,120,0,0.9) 0px, rgba(255,120,0,0.9) 2px, transparent 2px, transparent 80px);
  background-size: 80px 80px;
  width: 200%;
  height: 200%;
  transform: rotateX(75deg) translateY(50px);
  animation: grid-move 6s linear infinite;
  opacity: 0.7; /* brighter */
}
@keyframes grid-move {
  from { background-position-y: 0; }
  to { background-position-y: 80px; }
}

/* Student Walk + Parallax */
@keyframes walk {
  0% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-6px) scale(1.02); }
  100% { transform: translateY(0px) scale(1); }
}
.animate-walk {
  animation: walk 2.5s ease-in-out infinite;
}

@keyframes parallax-fast {
  0% { transform: translateX(-20px); }
  100% { transform: translateX(20px); }
}
.animate-parallax-fast {
  animation: parallax-fast 5s ease-in-out infinite alternate, walk 2.5s ease-in-out infinite;
}

@keyframes parallax-mid {
  0% { transform: translateX(-10px); }
  100% { transform: translateX(10px); }
}
.animate-parallax-mid {
  animation: parallax-mid 8s ease-in-out infinite alternate, walk 2.5s ease-in-out infinite;
}

@keyframes parallax-slow {
  0% { transform: translateX(-6px); }
  100% { transform: translateX(6px); }
}
.animate-parallax-slow {
  animation: parallax-slow 12s ease-in-out infinite alternate, walk 2.5s ease-in-out infinite;
}

/* Floating icons */
@keyframes float {
  from { transform: translateY(0px); }
  to { transform: translateY(-20px); }
}
.delay-1000 { animation-delay: 1s; }
.delay-2000 { animation-delay: 2s; }
`;
document.head.appendChild(style);
