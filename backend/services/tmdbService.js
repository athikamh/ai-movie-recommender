const axios = require("axios");

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

// TMDB genre name → ID
const GENRE_MAP = {
  Action: 28,
  Adventure: 12,
  Animation: 16,
  Comedy: 35,
  Crime: 80,
  Drama: 18,
  Fantasy: 14,
  Horror: 27,
  Romance: 10749,
  Thriller: 53,
  Family: 10751
};

// 🔹 Fetch details for ONE movie
async function getMovieDetails(movieId) {
  const [details, credits, videos, releases] = await Promise.all([
    axios.get(`${BASE_URL}/movie/${movieId}`, {
      params: { api_key: TMDB_API_KEY }
    }),
    axios.get(`${BASE_URL}/movie/${movieId}/credits`, {
      params: { api_key: TMDB_API_KEY }
    }),
    axios.get(`${BASE_URL}/movie/${movieId}/videos`, {
      params: { api_key: TMDB_API_KEY }
    }),
    axios.get(`${BASE_URL}/movie/${movieId}/release_dates`, {
      params: { api_key: TMDB_API_KEY }
    })
  ]);

  const trailer = videos.data.results.find(
    v => v.type === "Trailer" && v.site === "YouTube"
  );

  const cast = credits.data.cast.slice(0, 5).map(c => c.name);

  const usRelease = releases.data.results.find(r => r.iso_3166_1 === "US");
  const ageRating =
    usRelease?.release_dates?.[0]?.certification || "NR";

  return {
    id: movieId,
    title: details.data.title,
    overview: details.data.overview,
    rating: details.data.vote_average,
    runtime: details.data.runtime,
    poster: IMAGE_BASE + details.data.poster_path,
    releaseDate: details.data.release_date,
    originalLanguage: details.data.original_language,
    spokenLanguages: details.data.spoken_languages.map(l => l.english_name),
    cast,
    ageRating,
    trailer: trailer
      ? `https://www.youtube.com/watch?v=${trailer.key}`
      : null
  };
}

// 🔹 MAIN FUNCTION (clean + correct)
async function getMoviesFromTMDB(genres, language) {
  const genreIds = genres
    .map(g => GENRE_MAP[g])
    .filter(Boolean)
    .join(",");

  let movies = [];

  // 1️⃣ Language + Genre (best case)
  let res = await axios.get(`${BASE_URL}/discover/movie`, {
    params: {
      api_key: TMDB_API_KEY,
      with_genres: genreIds,
      with_original_language: language,
      sort_by: "vote_average.desc",
      "vote_count.gte": 100,
      page: 1
    }
  });

  movies = res.data.results || [];

  // 2️⃣ Language only fallback
  if (movies.length < 5) {
    res = await axios.get(`${BASE_URL}/discover/movie`, {
      params: {
        api_key: TMDB_API_KEY,
        with_original_language: language,
        sort_by: "popularity.desc",
        page: 1
      }
    });
    movies = [...movies, ...(res.data.results || [])];
  }

  // 3️⃣ Genre only fallback (any language)
  if (movies.length < 10) {
    res = await axios.get(`${BASE_URL}/discover/movie`, {
      params: {
        api_key: TMDB_API_KEY,
        with_genres: genreIds,
        sort_by: "popularity.desc",
        page: 1
      }
    });
    movies = [...movies, ...(res.data.results || [])];
  }

  // 🔥 unique + limit
  movies = movies
    .filter((m, i, arr) => i === arr.findIndex(x => x.id === m.id))
    .slice(0, 10);

  // 🎬 full details
  return Promise.all(movies.map(m => getMovieDetails(m.id)));
}

module.exports = { getMoviesFromTMDB };
