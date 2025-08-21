// src/api.js
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function explainCode(code, difficulty) {
  try {
    const response = await fetch(`${API_BASE}/api/explain/explain-code`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, difficulty }),
    });

    const data = await response.json();
    return data.explanation || "No explanation received.";
  } catch (err) {
    console.error("API Error:", err);
    return "⚠️ Failed to fetch explanation. Check server.";
  }
}
