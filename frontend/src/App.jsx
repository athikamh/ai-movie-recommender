import { useEffect, useState } from "react";
import "./index.css";

const API_BASE = "http://localhost:5000";

/* 🔊 Sounds */
const playHoverSound = () => {
  const audio = new Audio("/sounds/hover.mp3");
  audio.volume = 0.2;
  audio.play().catch(() => {});
};

const playClickSound = () => {
  const audio = new Audio("/sounds/click.mp3");
  audio.volume = 0.3;
  audio.play().catch(() => {});
};



/* 🎭 Mood Rows */
const MOOD_ROWS = [
  { title: "🔥 Horror Night", mood: "horror night" },
  { title: "😄 Feel Good", mood: "happy" },
  { title: "💥 Action Rush", mood: "action packed" },
  { title: "💔 Lonely but Hopeful", mood: "lonely but hopeful" }
];

/* 🧠 Mood Aliases */
const MOOD_ALIASES = {
  delusional: "horror night",
  confused: "lonely but hopeful",
  lost: "lonely but hopeful",
  broken: "lonely but hopeful",
  sad: "lonely but hopeful",
  angry: "action packed",
  rage: "action packed",
  excited: "happy",
  fun: "happy",
  dark: "horror night",
  creepy: "horror night"
};

/* 🌍 Languages */
const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "ta", label: "Tamil" },
  { code: "hi", label: "Hindi" },
  { code: "te", label: "Telugu" },
  { code: "ml", label: "Malayalam" },
  { code: "kn", label: "Kannada" },
  { code: "ko", label: "Korean" },
  { code: "ja", label: "Japanese" },
  { code: "fr", label: "French" },
  { code: "es", label: "Spanish" }
];

/* 🎬 Movie Card */
function MovieCard({ movie, onSelect }) {
  return (
    <div
      className="movie-card"
      onMouseEnter={playHoverSound}
      onClick={() => {
        playClickSound();
        onSelect(movie);
      }}
    >
      <img src={movie.poster} alt={movie.title} />
      <div className="overlay">
        <h3>{movie.title}</h3>
        <p>⭐ {movie.rating}</p>
      </div>
    </div>
  );
}

/* 💀 Skeleton Loader */
function SkeletonCard() {
  return (
    <div className="movie-card skeleton">
      <div className="skeleton-poster" />
    </div>
  );
}

export default function App() {

  const [language, setLanguage] = useState("ta");
  const [rows, setRows] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const [searchMood, setSearchMood] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  useEffect(() => {
  const unlockAudio = () => {
    hoverSound.play().then(() => hoverSound.pause()).catch(() => {});
    clickSound.play().then(() => clickSound.pause()).catch(() => {});
    document.removeEventListener("click", unlockAudio);
  };

  document.addEventListener("click", unlockAudio);
}, []);


  useEffect(() => {
    fetchAllRows();
  }, [language]);

  const fetchAllRows = async () => {
    setLoading(true);
    const data = {};

    for (const row of MOOD_ROWS) {
      const res = await fetch(
        `${API_BASE}/api/movies/recommend?mood=${encodeURIComponent(
          row.mood
        )}&language=${language}`
      );
      const json = await res.json();
      data[row.title] = json.results || [];
    }

    setRows(data);
    setLoading(false);
  };

  const handleSearch = async () => {
    if (!searchMood.trim()) return;

    const normalized = searchMood.toLowerCase().trim();
    const resolvedMood = MOOD_ALIASES[normalized] || searchMood;

    setSearching(true);

    const res = await fetch(
      `${API_BASE}/api/movies/recommend?mood=${encodeURIComponent(
        resolvedMood
      )}&language=${language}`
    );

    const json = await res.json();
    setSearchResults(json.results || []);
    setSearching(false);
  };

  const clearSearch = () => {
    setSearchMood("");
    setSearchResults([]);
  };

  return (
    <div className="app">
      {/* HERO */}
      <div className="hero">
        <h1>🎬 Ciniq</h1>
        <p>Movies that understand your mood</p>

        <div className="search-bar">
          <input
            type="text"
            placeholder="Type your mood (eg: happy, delusional)"
            value={searchMood}
            onChange={(e) => setSearchMood(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <button onClick={handleSearch}>Search</button>
          {searchMood && (
            <button className="clear-btn" onClick={clearSearch}>✖</button>
          )}
        </div>

        <select
          className="language-select"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          {LANGUAGES.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.label}
            </option>
          ))}
        </select>
      </div>

      {/* SEARCH RESULTS */}
      {searchMood && (
        <div className="row">
          <h2 className="row-title">🔍 Results for “{searchMood}”</h2>
          <div className="row-scroll">
            {searching
              ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
              : searchResults.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onSelect={setSelectedMovie}
                  />
                ))}
          </div>
        </div>
      )}

      {/* AUTO ROWS */}
      {!searchMood &&
        Object.entries(rows).map(([title, movies]) => (
          <div
            key={title}
            className={`row ${
              title.includes("Horror")
                ? "mood-horror"
                : title.includes("Feel")
                ? "mood-happy"
                : title.includes("Action")
                ? "mood-action"
                : "mood-lonely"
            }`}
          >
            <h2 className="row-title">{title}</h2>
            <div className="row-scroll">
              {loading
                ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
                : movies.map((movie) => (
                    <MovieCard
                      key={movie.id}
                      movie={movie}
                      onSelect={setSelectedMovie}
                    />
                  ))}
            </div>
          </div>
        ))}

      {/* MODAL */}
      {selectedMovie && (
        <div className="modal-backdrop" onClick={() => setSelectedMovie(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedMovie(null)}>
              ✖
            </button>

            <div className="modal-content">
              <img src={selectedMovie.poster} alt={selectedMovie.title} />
              <div className="modal-info">
                <h2>{selectedMovie.title}</h2>
                <p className="rating">⭐ {selectedMovie.rating}</p>
                <p className="overview">{selectedMovie.overview}</p>

                {selectedMovie.trailer && (
                  <iframe
                    className="trailer"
                    src={selectedMovie.trailer.replace("watch?v=", "embed/")}
                    title="Trailer"
                    allowFullScreen
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
