const express = require("express");
const router = express.Router();

router.get("/recommend", (req, res) => {
  const { mood } = req.query;

  res.json({
    mood: mood || "neutral",
    recommendations: [
      "Inception",
      "Interstellar",
      "The Dark Knight",
      "Parasite"
    ]
  });
});

module.exports = router;
