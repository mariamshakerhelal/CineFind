import { Link } from "react-router-dom";
import { Movie } from "../types/movie";
import { getImageUrl } from "../components/image";
import "../styles/MovieCard.css";

interface MovieCardProps {
  movie: Movie;
}

function MovieCard({ movie }: MovieCardProps) {
  const posterUrl =
    getImageUrl(movie.poster_path, "w500") ||
    "/placeholder.jpg";

  return (
    <Link
      to={`/movie/${movie.id}`}
      className="movie-card-link"
    >
      <article className="movie-card">
        <div className="movie-poster-wrapper">
          <img
            src={posterUrl}
            alt={movie.title}
            className="movie-poster"
            loading="lazy"
          />
        </div>

        <div className="movie-card-content">
          <h3>{movie.title}</h3>

          <p>
            {movie.release_date ||
              "Release date unavailable"}
          </p>

          <span>
            ★ {movie.vote_average.toFixed(1)}
          </span>
        </div>
      </article>
    </Link>
  );
}

export default MovieCard;