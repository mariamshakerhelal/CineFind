import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { getMovieDetails } from "../services/api";
import { getImageUrl } from "../components/image";
import "../styles/MovieDetails.css";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

function MovieDetails() {
  const { id } = useParams();

  const movieId = Number(id);

  const isValidMovieId =
  Number.isInteger(movieId) && movieId > 0;

  
  const {
    data: movie,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["movieDetails", movieId],
    queryFn: () => getMovieDetails(movieId),
    enabled: isValidMovieId,
  });

  if (isLoading) {
    return <Loading message="Loading movie..." />;
  }

  if (error || !movie) {
    return (
      <ErrorMessage
        message={
          error
            ? "Something went wrong while loading the movie."
            : "Movie not found."
        }
      />
    );
  }
  const posterUrl =
    getImageUrl(movie.poster_path, "w500") ||
    "/placeholder.jpg";

  const backdropUrl = getImageUrl(
    movie.backdrop_path,
    "original"
  );

  return (
    <main
      className="movie-details"
      style={
        backdropUrl
          ? {
              backgroundImage: `url(${backdropUrl})`,
            }
          : undefined
      }
    >
      <Link to="/" className="back-button">
        ← Back to movies
      </Link>

      <div className="details-content">
        <img
          src={posterUrl}
          alt={movie.title}
          className="details-poster"
        />

        <div className="details-info">
          <p className="details-label">
            MOVIE DETAILS
          </p>

          <h1>{movie.title}</h1>

          {movie.tagline && (
            <p className="tagline">
              "{movie.tagline}"
            </p>
          )}

          <div className="details-meta">
            <span>
              {movie.release_date || "Unknown date"}
            </span>

            <span>
              ★ {movie.vote_average.toFixed(1)}
            </span>

            {movie.runtime && (
              <span>{movie.runtime} min</span>
            )}
          </div>

          <div className="genres">
            {movie.genres?.map((genre) => (
              <span key={genre.id}>
                {genre.name}
              </span>
            ))}
          </div>

          <h2>Overview</h2>

          <p className="overview">
            {movie.overview || "No overview available."}
          </p>

          {(movie.budget > 0 || movie.revenue > 0) && (
            <div className="financial-info">
              {movie.budget > 0 && (
                <p>
                  <strong>Budget:</strong>{" "}
                  ${movie.budget.toLocaleString()}
                </p>
              )}

              {movie.revenue > 0 && (
                <p>
                  <strong>Revenue:</strong>{" "}
                  ${movie.revenue.toLocaleString()}
                </p>
              )}
            </div>
          )}

          {movie.homepage && (
            <a
              href={movie.homepage}
              target="_blank"
              rel="noreferrer"
              className="official-link"
            >
              Official Website
            </a>
          )}
        </div>
      </div>
    </main>
  );
}

export default MovieDetails;