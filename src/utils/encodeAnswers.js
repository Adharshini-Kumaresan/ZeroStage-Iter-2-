// src/utils/encodeAnswers.js
import questionBank from "./questionBank";

// Encode categorical answers into binary feature vector for Vertex AI
export function encodeAnswers(answers) {
    const encoded = [];

    questionBank.forEach((q) => {
        if (answers[q.id]) {
            // First option = employee-like → 0
            // Second option = entrepreneur-like → 1
            encoded.push(answers[q.id] === q.options[1] ? 1 : 0);
        } else {
            encoded.push(0); // default if unanswered
        }
    });

    return encoded;
}
