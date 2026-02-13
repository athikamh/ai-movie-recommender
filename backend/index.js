require("dotenv").config(); // ✅ MUST BE FIRST

console.log("GEMINI:", process.env.GEMINI_API_KEY ? "LOADED" : "MISSING");
console.log("TMDB:", process.env.TMDB_API_KEY ? "LOADED" : "MISSING");

const express = require("express");
const cors = require("cors");
const movieRoutes = require("./routes/movieRoutes");

const app = express();
const PORT = 5000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use("/api/movies", movieRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("AI Movie Recommender Backend is running 🚀");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
