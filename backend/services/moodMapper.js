function mapMoodToGenres(mood) {
  const m = mood.toLowerCase();

  // ✅ HAPPY / FEEL GOOD
  if (m.includes("happy") || m.includes("feel good") || m.includes("uplifting")) {
    return ["Comedy", "Romance", "Family"];
  }

  // ✅ ROMANTIC / LOVE
  if (m.includes("love") || m.includes("romantic")) {
    return ["Romance", "Drama"];
  }

  // ✅ HORROR
  if (m.includes("horror") || m.includes("scary") || m.includes("fear")) {
    return ["Horror", "Thriller"];
  }

  // ✅ ACTION
  if (m.includes("action") || m.includes("fight") || m.includes("mass")) {
    return ["Action", "Thriller"];
  }

  // ✅ SAD / LONELY
  if (m.includes("sad") || m.includes("lonely") || m.includes("emotional")) {
    return ["Drama"];
  }

  // fallback
  return null;
}

module.exports = { mapMoodToGenres };
