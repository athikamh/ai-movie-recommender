// backend/services/fallbackService.js

function fallbackMoviePreferences(mood) {
  const m = mood.toLowerCase();

  // Emotional / sad
  if (m.includes("lonely") || m.includes("sad") || m.includes("heartbroken")) {
    return {
      moodAnalysis: "User is feeling emotionally low or disconnected",
      genres: ["Drama", "Romance"],
      tone: "Emotional and comforting"
    };
  }

  // Hopeful / healing
  if (m.includes("hope") || m.includes("motivated") || m.includes("inspired")) {
    return {
      moodAnalysis: "User wants uplifting and meaningful stories",
      genres: ["Drama"],
      tone: "Hopeful and inspiring"
    };
  }

  // Happy / cheerful
  if (m.includes("happy") || m.includes("joy") || m.includes("fun")) {
    return {
      moodAnalysis: "User is in a cheerful mood",
      genres: ["Comedy", "Family"],
      tone: "Light-hearted and joyful"
    };
  }

  // Comedy specific
  if (m.includes("comedy") || m.includes("laugh")) {
    return {
      moodAnalysis: "User wants to laugh and relax",
      genres: ["Comedy"],
      tone: "Funny and relaxed"
    };
  }

  // Horror / fear
  if (m.includes("horror") || m.includes("scary") || m.includes("fear")) {
    return {
      moodAnalysis: "User wants fear, suspense, or thrill",
      genres: ["Horror", "Thriller"],
      tone: "Dark and suspenseful"
    };
  }

  // Anger / intensity
  if (m.includes("angry") || m.includes("rage") || m.includes("intense")) {
    return {
      moodAnalysis: "User wants intense and powerful content",
      genres: ["Action", "Thriller"],
      tone: "High energy and aggressive"
    };
  }

  // Romance
  if (m.includes("love") || m.includes("romantic")) {
    return {
      moodAnalysis: "User wants romantic storytelling",
      genres: ["Romance"],
      tone: "Emotional and intimate"
    };
  }

  // Adventure / fantasy
  if (m.includes("fantasy") || m.includes("escape") || m.includes("adventure")) {
    return {
      moodAnalysis: "User wants to escape reality",
      genres: ["Fantasy", "Adventure"],
      tone: "Imaginative and exciting"
    };
  }

  // Default
  return {
    moodAnalysis: "Neutral or unclear mood",
    genres: ["Drama"],
    tone: "Balanced"
  };
}

module.exports = { fallbackMoviePreferences };
