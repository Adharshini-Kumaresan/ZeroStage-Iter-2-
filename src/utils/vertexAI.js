// src/utils/vertexAI.js
import questionBank from "./questionBank";

export async function callVertexAI(encodedFeatures, answers) {
    console.log("📡 Sending request to Cloud Function:", {
        encodedFeatures,
        questions: questionBank,
        answers,
    });

    // ✅ Your deployed Cloud Function URL
    const url = "https://asia-south1-hypnotic-matter-472708-u9.cloudfunctions.net/predictPsychometric";

    const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            encodedFeatures,
            questions: questionBank, // full test questions
            answers,                 // user’s raw answers
        }),
    });

    console.log("📡 Response status:", res.status);

    if (!res.ok) {
        const err = await res.text();
        console.error("❌ Cloud Function error:", err);
        throw new Error(`Vertex AI request failed: ${err}`);
    }

    const data = await res.json();
    console.log("📡 Cloud Function response:", data);

    return data; // expected: [ { strengths, suggestion, keyInsight } ]
}
