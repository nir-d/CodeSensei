const dotenv = require("dotenv");
const path = require("path");

// Load environment variables FIRST
dotenv.config({ path: path.resolve(__dirname, "../.env") });
console.log("GEMINI_API_KEY:", process.env.GEMINI_API_KEY ? "LOADED ✅" : "NOT LOADED ❌");

const express = require("express");
const cors = require("cors");
const explainRoute = require("./routes/explain");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/explain", explainRoute);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
