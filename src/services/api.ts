import {
  GenreResponse,
  Movie,
  MovieDetails,
  MovieResponse,
} from "../types/movie";

const API_KEY = process.env.REACT_APP_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

if (!API_KEY) {
  throw new Error(
    "TMDB API key is not configured."
  );
}

export const getPopularMovies = async (
  page: number = 1
): Promise<MovieResponse> => {
  const response = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch popular movies");
  }

  return response.json();
};

export const searchMovies = async (
  query: string,
  page: number = 1,
  signal?: AbortSignal
): Promise<MovieResponse> => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
      query
    )}&page=${page}`,
    { signal }
  );

  if (!response.ok) {
    throw new Error("Failed to search movies");
  }

  return response.json();
};

export const getMoviesByGenre = async (
  genreId: number,
  page: number = 1
): Promise<MovieResponse> => {
  const response = await fetch(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&page=${page}&sort_by=popularity.desc`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch movies by genre");
  }

  return response.json();
};

export const searchMoviesByGenre = async (
  query: string,
  genreId: number
): Promise<Movie[]> => {
  const movies: Movie[] = [];
  let searchPage = 1;
  let totalPages = 1;

  while (searchPage <= totalPages && searchPage <= 500) {
    const data = await searchMovies(query, searchPage);

    totalPages = Math.min(data.total_pages || 1, 500);

    const matchingMovies = data.results.filter(
      (movie) =>
        movie.genre_ids?.includes(genreId) ?? false
    );

    movies.push(...matchingMovies);

    searchPage++;
  }

  return movies;
};

export const getMovieGenres = async (): Promise<GenreResponse> => {
  const response = await fetch(
    `${BASE_URL}/genre/movie/list?api_key=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch movie genres");
  }

  return response.json();
};

export const getMovieDetails = async (
  id: number
): Promise<MovieDetails> => {
  const response = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch movie details");
  }

  return response.json();
};

