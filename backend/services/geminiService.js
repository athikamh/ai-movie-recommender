const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function getMoviePreferences(mood, language) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-1.0-pro"
    });

    const prompt = `
User mood: "${mood}"
Preferred language: "${language}"

You are a movie recommendation assistant.

TASKS:
1. Understand the emotional mood
2. Convert it into TMDB genres ONLY
3. Keep genres realistic and emotional
4. Respond ONLY in valid JSON (no markdown, no explanation)

Allowed TMDB genres:
Action, Adventure, Animation, Comedy, Crime, Drama, Fantasy,
History, Horror, Music, Mystery, Romance, Science Fiction,
Thriller, War, Western

JSON format:
{
  "moodAnalysis": "...",
  "genres": ["Drama", "Romance"],
  "tone": "..."
}
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    console.log("✅ Gemini raw output:\n", text);

    return JSON.parse(text);
  } catch (error) {
    console.error("❌ Gemini SDK error:", error.message);
    throw error;
  }
}

module.exports = {
  getMoviePreferences
};
