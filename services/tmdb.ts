const TMDB_BASE_URL = "https://api.themoviedb.org/3";

const TMDB_TOKEN = process.env.EXPO_PUBLIC_TMDB_TOKEN;

export async function getPopularMovies() {
  const response = await fetch(
    `${TMDB_BASE_URL}/movie/popular?language=en-US&page=1`,
    {
      headers: {
        Authorization: `Bearer ${TMDB_TOKEN}`,
        accept: "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch movies");
  }

  return response.json();
}