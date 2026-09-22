import { useQuery } from "@tanstack/react-query";
import {
  getMovieGenres,
  getMoviesByGenre,
  getPopularMovies,
  searchMovies,
  searchMoviesByGenre,
} from "../services/api";

export function useMovies(
  search: string,
  selectedGenre: number | null,
  page: number
) {
  const trimmedSearch = search.trim();

  const genresQuery = useQuery({
    queryKey: ["movieGenres"],
    queryFn: getMovieGenres,
  });
  //the movie data required
  const moviesQuery = useQuery({
    queryKey: [
      "movies",
      trimmedSearch,
      selectedGenre,
      page,
    ],
    //search + genre
    queryFn: async () => {
      if (
        trimmedSearch &&
        selectedGenre !== null
      ) {
        const allMovies =
          await searchMoviesByGenre(
            trimmedSearch,
            selectedGenre
          );

        const startIndex = (page - 1) * 20;

        return {
          movies: allMovies.slice(
            startIndex,
            startIndex + 20
          ),
          totalPages: Math.max(
            1,
            Math.ceil(allMovies.length / 20)
          ),
        };
      }
      //search
      if (trimmedSearch) {
        const data = await searchMovies(
          trimmedSearch,
          page
        );

        return {
          movies: data.results,
          totalPages: Math.min(
            data.total_pages || 1,
            500
          ),
        };
      }
      //genre
      if (selectedGenre !== null) {
        const data = await getMoviesByGenre(
          selectedGenre,
          page
        );

        return {
          movies: data.results,
          totalPages: Math.min(
            data.total_pages || 1,
            500
          ),
        };
      }
      //nth
      const data = await getPopularMovies(page);

      return {
        movies: data.results,
        totalPages: Math.min(
          data.total_pages || 1,
          500
        ),
      };
    },
  });

  return {
    movies: moviesQuery.data?.movies || [],
    genres: genresQuery.data?.genres || [],
    totalPages:
      moviesQuery.data?.totalPages || 1,
    loading:
      moviesQuery.isLoading ||
      genresQuery.isLoading,
    error:
      moviesQuery.isError ||
      genresQuery.isError
        ? "Something went wrong while loading the movies."
        : "",
  };
}