const express = require("express");
// Use built-in fetch (Node.js 18+) or fall back to node-fetch if available
let fetchFn = globalThis.fetch;
if (!fetchFn) {
  try {
    // node-fetch v3 is ESM; using dynamic import to avoid require issues in CJS
    fetchFn = (...args) => import("node-fetch").then(({ default: f }) => f(...args));
  } catch (_) {
    // As a last resort, try require (for node-fetch v2)
    try {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      fetchFn = require("node-fetch");
    } catch (e) {
      throw new Error("No fetch implementation found. Use Node 18+ or install node-fetch.");
    }
  }
}

const router = express.Router();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// ✅ Test route
router.get("/", (req, res) => {
  res.send("Explain API (Gemini) working!");
});

// ✅ POST /api/explain/explain-code
router.post("/explain-code", async (req, res) => {
  try {
    const { code, difficulty } = req.body;

    if (!code) {
      return res.status(400).json({ error: "Code is required" });
    }

    if (!GEMINI_API_KEY) {
      return res.status(500).json({
        error: "Gemini API key not configured. Please add GEMINI_API_KEY to the .env file."
      });
    }

    const mode = difficulty || "Beginner";
    // ✅ Two-line pair format with clear intensity differences
    const prompt = `You are an explainer. Produce STRICT two-line pairs per original code line with ${mode.toLowerCase()}-appropriate depth.

OUTPUT FORMAT (STRICT):
- For EACH non-empty original code line, output EXACTLY TWO lines:
  1) The exact code line as-is (no edits, no prefixes like // or #).
  2) A brief explanation sentence on the NEXT line.
- Do NOT place explanation on the same line as code.
- Do NOT use bullets, numbering, headings, or code fences.
- No extra blank lines anywhere. Maintain original order of code lines.
- Skip purely blank lines; skip lines that are only braces or whitespace.

INTENSITY GUIDE (must vary by level):
- beginner: 6–12 words; everyday language; avoid jargon. Define terms simply (e.g., "variable = a named box to store a value"). Focus on what it does.
- intermediate: 8–16 words; allow common terms (variable, function, loop, condition). Mention purpose/effect or data flow briefly.
- advanced: 10–20 words; technical and compact. Include types/semantics when relevant (scope, mutation, reference vs value, short-circuit). Mention side effects or complexity only if meaningful.

Use the requested level now: ${mode}.

Code:
${code}`;

    // ✅ Call Gemini API
    const response = await fetchFn(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }]
            }
          ]
        }),
      }
    );

    const data = await response.json();

    if (data.error) {
      console.error("Gemini API Error:", data.error);
      return res.status(500).json({ error: data.error.message });
    }

    const explanation = data.candidates?.[0]?.content?.parts?.[0]?.text || "No explanation found.";

    res.json({ explanation });
  } catch (err) {
    console.error("Error in /explain-code:", err);
    res.status(500).json({ error: "Something went wrong." });
  }
});

module.exports = router;
