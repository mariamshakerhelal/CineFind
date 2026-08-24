import {
  useEffect,
  useRef,
  useState,
} from "react";
import {
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { searchMovies } from "../services/api";
import { Movie } from "../types/movie";
import { getImageUrl } from "../components/image";
import "../styles/SearchBar.css";

function SearchBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const currentSearch =
    searchParams.get("search") || "";

  const [value, setValue] =
    useState(currentSearch);

  const [suggestions, setSuggestions] =
    useState<Movie[]>([]);

  const [loading, setLoading] =
    useState(false);

  const [showSuggestions, setShowSuggestions] =
    useState(false);

  const searchRef =
    useRef<HTMLDivElement>(null);

  useEffect(() => {
    setValue(currentSearch);
  }, [currentSearch]);

  useEffect(() => {
    const trimmedValue = value.trim();

    if (!trimmedValue) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    const timer = window.setTimeout(
      async () => {
        try {
          setLoading(true);

          const data = await searchMovies(
            trimmedValue,
            1
          );

          setSuggestions(
            data.results.slice(0, 6)
          );

          setShowSuggestions(true);
        } catch {
          setSuggestions([]);
        } finally {
          setLoading(false);
        }
      },
      350
    );

    return () => {
      window.clearTimeout(timer);
    };
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (
      event: MouseEvent
    ) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(
          event.target as Node
        )
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  const submitSearch = () => {
    const trimmedValue = value.trim();

    if (!trimmedValue) {
      navigate("/?page=1");
      setShowSuggestions(false);
      return;
    }

    const params = new URLSearchParams();

    params.set("search", trimmedValue);
    params.set("page", "1");

    navigate(`/?${params.toString()}`);

    setShowSuggestions(false);
  };

  const handleSuggestionClick = (
    movie: Movie
  ) => {
    navigate(`/movie/${movie.id}`);
    setShowSuggestions(false);
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === "Enter") {
      event.preventDefault();
      submitSearch();
    }

    if (event.key === "Escape") {
      setShowSuggestions(false);
    }
  };

  const handleFocus = () => {
    if (
      value.trim() &&
      suggestions.length > 0
    ) {
      setShowSuggestions(true);
    }
  };

  const clearSearch = () => {
    setValue("");
    setSuggestions([]);
    setShowSuggestions(false);

    if (location.pathname === "/") {
      navigate("/?page=1");
    }
  };

  return (
    <div
      className="search-bar-wrapper"
      ref={searchRef}
    >
      <div className="search-bar">
        <input
          type="text"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            setShowSuggestions(true);
          }}
          onKeyDown={handleKeyDown}
          onFocus={handleFocus}
          placeholder="Search for a movie..."
          aria-label="Search for a movie"
          autoComplete="off"
        />

        {value && (
          <button
            type="button"
            className="search-clear"
            onClick={clearSearch}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>

      {showSuggestions &&
        value.trim() && (
          <div className="search-suggestions">
            {loading && (
              <div className="search-status">
                Searching...
              </div>
            )}

            {!loading &&
              suggestions.length === 0 && (
                <div className="search-status">
                  No movies found
                </div>
              )}

            {!loading &&
              suggestions.length > 0 &&
              suggestions.map((movie) => {
                const posterUrl =
                  getImageUrl(
                    movie.poster_path,
                    "w92"
                  );

                return (
                  <button
                    type="button"
                    className="search-suggestion"
                    key={movie.id}
                    onClick={() =>
                      handleSuggestionClick(
                        movie
                      )
                    }
                  >
                    <div className="suggestion-poster">
                      {posterUrl ? (
                        <img
                          src={posterUrl}
                          alt={movie.title}
                        />
                      ) : (
                        <div className="poster-placeholder">
                          🎬
                        </div>
                      )}
                    </div>

                    <div className="suggestion-info">
                      <span className="suggestion-title">
                        {movie.title}
                      </span>

                      <span className="suggestion-year">
                        {movie.release_date
                          ? movie.release_date.slice(
                              0,
                              4
                            )
                          : "Release date unavailable"}
                      </span>
                    </div>
                  </button>
                );
              })}

            {!loading &&
              suggestions.length > 0 && (
                <div className="search-hint">
                  Press <strong>Enter</strong> to see
                  all results
                </div>
              )}
          </div>
        )}
    </div>
  );
}

export default SearchBar;