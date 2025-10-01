// src/pages/ResultsPage.jsx
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
    Radar,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    ResponsiveContainer,
} from "recharts";

export default function ResultsPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const [loading, setLoading] = useState(true);
    const [profile, setProfile] = useState(null);
    const [suggestion, setSuggestion] = useState("Mixed");
    const [keyInsight, setKeyInsight] = useState("");

    useEffect(() => {
        try {
            const mlResult = location.state?.mlResult;

            if (!mlResult) {
                throw new Error("No ML results passed to ResultsPage");
            }

            console.log("📡 Loaded ML result:", mlResult);

            setProfile(mlResult.strengths);
            setSuggestion(mlResult.suggestion);
            setKeyInsight(mlResult.keyInsight);
        } catch (err) {
            console.error("❌ Error loading results:", err);
            setProfile(null);
            setSuggestion("Mixed");
            setKeyInsight("");
        } finally {
            setLoading(false);
        }
    }, [location.state]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-600 text-lg">Loading your AI-powered results...</p>
            </div>
        );
    }

    if (!profile) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-red-600 text-lg">
                    ❌ Could not fetch results. Please try again later.
                </p>
            </div>
        );
    }

    // 📊 Radar chart data
    const radarData = Object.keys(profile).map((key) => ({
        subject: key,
        score: profile[key],
    }));

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
            {/* Header */}
            <h1 className="text-3xl font-heading text-gray-900 mb-2">
                Your Strengths & Recommendations
            </h1>
            <p className="text-gray-600 mb-10 text-center max-w-xl">
                Based on your psychometric assessment, here&apos;s your unique profile and
                AI-powered recommendation.
            </p>

            {/* Profile Section */}
            <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-5xl mb-10">
                <h2 className="text-xl font-semibold text-gray-800 mb-6">
                    Your Psychometric Profile
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {/* Radar Chart */}
                    <div className="w-full h-72">
                        <ResponsiveContainer>
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                                <PolarGrid />
                                <PolarAngleAxis dataKey="subject" />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                                <Radar
                                    name="Strengths"
                                    dataKey="score"
                                    stroke="#2563eb"
                                    fill="#2563eb"
                                    fillOpacity={0.6}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Breakdown Bars */}
                    <div>
                        {Object.entries(profile).map(([skill, val]) => (
                            <div key={skill} className="mb-4">
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-gray-700">{skill}</span>
                                    <span className="font-medium">{val}%</span>
                                </div>
                                <div className="h-3 bg-gray-200 rounded-full">
                                    <div
                                        className="h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                                        style={{ width: `${val}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Model Suggestion */}
                <div className="mt-6 p-3 bg-purple-50 border-l-4 border-purple-600 rounded">
                    <p className="text-sm text-gray-800">
                        <strong>Model Suggestion:</strong> {suggestion}
                    </p>
                </div>

                {/* Key Insight */}
                <div className="mt-4 p-4 bg-blue-50 border-l-4 border-blue-600 rounded">
                    <p className="text-sm text-gray-800">
                        <strong>Key Insight:</strong> {keyInsight}
                    </p>
                </div>
            </div>

            {/* Career vs Entrepreneurship Paths */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl">
                {/* Career Path */}
                <div className="bg-white rounded-2xl shadow p-6 text-center">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">
                        Career Path 🎯
                    </h3>
                    <p className="text-gray-600 mb-4">
                        Discover careers aligned to your strengths
                    </p>
                    <ul className="text-gray-600 mb-6 text-sm space-y-1">
                        <li>• Structured Growth</li>
                        <li>• Expert Mentorship</li>
                        <li>• Industry Networks</li>
                        <li>• Stable Progression</li>
                    </ul>
                    <button
                        onClick={() => navigate("/dashboard/employee")}
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:scale-105 transition"
                    >
                        Let&apos;s Go →
                    </button>
                </div>

                {/* Entrepreneurship Path */}
                <div className="bg-white rounded-2xl shadow p-6 text-center">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">
                        Entrepreneurship Path 🚀
                    </h3>
                    <p className="text-gray-600 mb-4">
                        Turn your ambition into a startup journey
                    </p>
                    <ul className="text-gray-600 mb-6 text-sm space-y-1">
                        <li>• Innovation Focus</li>
                        <li>• Team Building</li>
                        <li>• Market Impact</li>
                        <li>• Unlimited Growth</li>
                    </ul>
                    <button
                        onClick={() => navigate("/dashboard/entrepreneur")}
                        className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:scale-105 transition"
                    >
                        Let&apos;s Go →
                    </button>
                </div>
            </div>

            <p className="text-gray-500 text-sm mt-6 text-center max-w-lg">
                Remember: You can explore both paths as you grow! The skills you build in
                either direction will serve you throughout your career.
            </p>
        </div>
    );
}
