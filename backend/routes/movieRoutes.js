const express = require("express");
const router = express.Router();

const { getMoviesFromTMDB } = require("../services/tmdbService");
const { getMoviePreferences } = require("../services/geminiService");
const { mapMoodToGenres } = require("../services/moodMapper");

router.get("/recommend", async (req, res) => {
  try {
    const { mood, language = "en" } = req.query;

    if (!mood) {
      return res.status(400).json({ error: "Mood is required" });
    }

    // 1️⃣ RULE-BASED MOOD CHECK (fast & accurate)
    let genres = mapMoodToGenres(mood);

    // 2️⃣ FALLBACK TO GEMINI ONLY IF NEEDED
    if (!genres) {
      const aiResult = await getMoviePreferences(mood, language);
      genres = aiResult.genres;
    }

    // 3️⃣ FETCH MOVIES FROM TMDB
    const movies = await getMoviesFromTMDB(genres, language);

    res.json({
      mood,
      language,
      genres,
      results: movies
    });

  } catch (error) {
    console.error("Movie recommendation error:", error);
    res.status(500).json({ error: "Failed to fetch recommendations" });
  }
});

module.exports = router;
