// src/pages/test.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import questionBank from "../utils/questionBank";
import { encodeAnswers } from "../utils/encodeAnswers";
import { callVertexAI } from "../utils/vertexAI"; // ✅ updated backend call
import Logo from "../assets/zerostage-logo.png";

export default function TestPage() {
    const navigate = useNavigate();
    const [answers, setAnswers] = useState({});
    const [currentIndex, setCurrentIndex] = useState(0);

    const totalQuestions = questionBank.length;
    const currentQuestion = questionBank[currentIndex];

    const handleAnswer = (qid, option) => {
        setAnswers({ ...answers, [qid]: option });
    };

    const handleNext = () => {
        if (currentIndex < totalQuestions - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            handleSubmit();
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const handleSubmit = async () => {
        try {
            const user = auth.currentUser;
            if (!user) {
                alert("⚠️ Please login first!");
                return;
            }

            // 1️⃣ Encode answers
            const encodedFeatures = encodeAnswers(answers);

            // 2️⃣ Call backend Cloud Function with all required fields
            const preds = await callVertexAI(encodedFeatures, answers);

            const mlResult = preds?.[0] || {};
            console.log("✅ Backend ML+Gemini result:", mlResult);

            // 3️⃣ Save to Firestore
            await setDoc(doc(db, "results", user.uid), {
                uid: user.uid,
                email: user.email,
                answers,
                encodedFeatures,
                suggestion: mlResult.suggestion || "Mixed",
                strengths: mlResult.strengths || {},
                keyInsight: mlResult.keyInsight || "",
                timestamp: new Date(),
            });

            console.log("✅ Results saved to Firestore");

            // 4️⃣ Navigate to results page with full ML result
            navigate("/results", { state: { mlResult } });
        } catch (error) {
            console.error("❌ Error submitting test:", error);
        }
    };

    // Floating icons
    const [icons, setIcons] = useState([]);
    useEffect(() => {
        const options = ["📚", "💡", "🎓"];
        const generated = Array.from({ length: 10 }).map(() => ({
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 20 + 16,
            duration: Math.random() * 12 + 6,
            symbol: options[Math.floor(Math.random() * options.length)],
        }));
        setIcons(generated);
    }, []);

    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center px-4 py-10 bg-gradient-to-br from-blue-900 via-purple-900 to-black overflow-hidden">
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
                        className="absolute text-white/40"
                    >
                        {icon.symbol}
                    </span>
                ))}
            </div>

            {/* ✅ Logo */}
            <img src={Logo} alt="App Logo" className="w-16 h-16 mb-4 rounded-full shadow-md z-10" />

            {/* Title */}
            <h1 className="text-3xl font-bold text-white drop-shadow-lg mb-2 z-10">
                Understanding Your Strengths
            </h1>
            <p className="text-white/70 text-center max-w-md mb-8 z-10">
                This will help us understand your unique talents and create a personalized path for you.
            </p>

            {/* Progress info */}
            <div className="w-full max-w-2xl mb-6 z-10">
                <div className="flex justify-between mb-2 text-sm text-white/70">
                    <span>
                        Question {currentIndex + 1} of {totalQuestions}
                    </span>
                    <span className="font-medium text-emerald-400">
                        {Math.round(((currentIndex + 1) / totalQuestions) * 100)}% Complete
                    </span>
                </div>
                <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                    <div
                        className="h-3 bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500 rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
                    ></div>
                </div>
            </div>

            {/* Question Card */}
            <div className="w-full max-w-2xl backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-8 z-10">
                <p className="text-xl text-white font-semibold mb-6 drop-shadow">
                    {currentQuestion.question}
                </p>

                <div className="flex flex-col gap-4">
                    {currentQuestion.options.map((opt) => (
                        <button
                            key={opt}
                            onClick={() => handleAnswer(currentQuestion.id, opt)}
                            className={`px-6 py-3 rounded-lg text-base font-medium transform transition duration-200 shadow-md 
                ${answers[currentQuestion.id] === opt
                                    ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white scale-105 shadow-lg"
                                    : "bg-white/20 text-white hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500 hover:scale-105"
                                }`}
                        >
                            {opt}
                        </button>
                    ))}
                </div>
            </div>

            {/* Navigation Buttons */}
            <div className="mt-8 flex justify-between w-full max-w-2xl z-10">
                <button
                    onClick={handlePrev}
                    disabled={currentIndex === 0}
                    className="px-6 py-3 rounded-lg border border-white/40 text-white/70 disabled:opacity-30 
                     transform transition duration-200 shadow-md hover:scale-105 hover:bg-white/10"
                >
                    Previous
                </button>

                <button
                    onClick={handleNext}
                    className="px-6 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-emerald-500 text-white font-semibold 
                     transform transition duration-200 shadow-lg hover:scale-105 hover:from-orange-500 hover:to-pink-500"
                >
                    {currentIndex === totalQuestions - 1 ? "Submit Test" : "Next Question"}
                </button>
            </div>
        </div>
    );
}

/* ✅ Extra CSS Animations */
const style = document.createElement("style");
style.innerHTML = `
@keyframes float {
  from { transform: translateY(0px); }
  to { transform: translateY(-20px); }
}
`;
document.head.appendChild(style);
