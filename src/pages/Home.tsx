import { useSearchParams } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";
import { useMovies } from "../components/useMovies";
import "../styles/Home.css";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

function Home() {
  const [searchParams, setSearchParams] =
    useSearchParams();

  const search =
    searchParams.get("search") || "";

  const page =
    Number(searchParams.get("page")) || 1;

  const genreParam =
    searchParams.get("genre");

  const selectedGenre =
    genreParam
      ? Number(genreParam)
      : null;

  const {
    movies,
    genres,
    totalPages,
    loading,
    error,
  } = useMovies(
    search,
    selectedGenre,
    page
  );

  const selectedGenreName =
    selectedGenre === null
      ? ""
      : genres.find(
          (genre) =>
            genre.id === selectedGenre
        )?.name || "";

  const resultsTitle =
    search.trim() &&
    selectedGenreName
      ? `"${search}" in ${selectedGenreName}`
      : search.trim()
        ? `Results for "${search}"`
        : selectedGenreName
          ? `${selectedGenreName} Movies`
          : "Popular Movies";

  const resultsEyebrow =
    search.trim() ||
    selectedGenreName
      ? "SEARCH RESULTS"
      : "CURATED FOR YOU";

  const handlePageChange = (
    newPage: number
  ) => {
    const params = new URLSearchParams(
      searchParams
    );

    params.set(
      "page",
      String(newPage)
    );

    setSearchParams(params);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <main className="home">
      <section className="hero">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="hero-inner">
          <div className="hero-content">
            <p className="eyebrow">
              DISCOVER
            </p>

            <h1>
              Find your next
              <br />
              movie.
            </h1>

            <p className="hero-description">
              Search through thousands of movies
              and discover something worth
              watching.
            </p>
          </div>
        </div>
      </section>

      <section className="results">
        <div className="results-header">
          <div>
            <p className="results-eyebrow">
              {resultsEyebrow}
            </p>

            <h2>{resultsTitle}</h2>
          </div>

          <span className="page-number">
            Page {page} of {totalPages}
          </span>
        </div>

        {loading && (
          <Loading message="Finding something good..." />
          )}

        {!loading && error && (
          <ErrorMessage message={error} />
)}
        {!loading &&
          !error &&
          movies.length === 0 && (
            <div className="status-message">
              <h3>No movies found</h3>
              <p>
                Try another title or choose a
                different category.
              </p>
            </div>
          )}

        {!loading &&
          !error &&
          movies.length > 0 && (
            <>
              <div className="movie-list">
                {movies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                  />
                ))}
              </div>

              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={
                  handlePageChange
                }
              />
            </>
          )}
      </section>
    </main>
  );
}

export default Home;