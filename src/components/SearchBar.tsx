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
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

function SearchBar() {
  const navigate = useNavigate();
  const location = useLocation();

  // Read and update search parameters in the URL
  const [searchParams, setSearchParams] =
    useSearchParams();
  const currentSearch =
    searchParams.get("search") || "";
  // Local input state is kept separate from the URL
  // so suggestions can update while the user is typing
  const [value, setValue] =
    useState(currentSearch);
  // Stores the movie suggestions returned by TMDB
  const [suggestions, setSuggestions] =
    useState<Movie[]>([]);
  // Tracks whether loading the suggestions failed
  const [suggestionError, setSuggestionError] =
    useState(false);

  // Tracks the loading state of the suggestion request
  const [loading, setLoading] =
    useState(false);

  // Controls whether the suggestions dropdown is visible
  const [showSuggestions, setShowSuggestions] =
    useState(false);
  // Used to detect clicks outside the search bar
  const searchRef =
    useRef<HTMLDivElement>(null);
  // Keep the input synchronized with the search value
  // from the URL when the URL changes
  useEffect(() => {
    setValue(currentSearch);
  }, [currentSearch]);


  // Fetch search suggestions whenever the input value changes
  useEffect(() => {
    const trimmedValue = value.trim();

   // Do not make an API request for an empty search
    if (!trimmedValue) {
      setSuggestions([]);
      setSuggestionError(false);
      setLoading(false);
      setShowSuggestions(false);
      return;
    }
    // Allows an in-progress request to be cancelled
    // when the user changes the search value
    const controller = new AbortController();
    // Debounce the API request so it does not run
    // on every single keystroke
    const timer = window.setTimeout(
      async () => {
        try {
          setSuggestionError(false);
          setLoading(true);

          const data = await searchMovies(
            trimmedValue,
            1,
            controller.signal
          );
          // Only show the first 6 results in the dropdown  
          setSuggestions(
            data.results.slice(0, 6)
          );

          setShowSuggestions(true);
        } catch (error) {
          if (
            // An aborted request is intentional, so it
            // should not be treated as an actual error
            error instanceof DOMException &&
            error.name === "AbortError"
          ) {
            return;
          }

          setSuggestions([]);
          setSuggestionError(true);
        } finally {
          // Avoid changing the loading state after
          // the request has been cancelled.
          if (!controller.signal.aborted) {
            setLoading(false);
          }
        }
      },
      350
    );
    // Cancel the timer and request when the value changes
    // or when the component is unmounted

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [value]);
  // Close the suggestions dropdown when the user
  // clicks anywhere outside the search bar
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
    // Remove the event listener when the component
    // unmounts to prevent unnecessary listeners
    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );  
    };
  }, []);
  // Submit the search by updating the URL parameters
  const submitSearch = () => {
    const trimmedValue = value.trim();

    const params = new URLSearchParams(
      searchParams
    );
    // If the input is empty, remove the search parameter
    if (!trimmedValue) {
      params.delete("search");
      params.set("page", "1");

      setSearchParams(params);
      setShowSuggestions(false);
      return;
    }

    // Start from the first page for every new search
    params.set("search", trimmedValue);
    params.set("page", "1");

    setSearchParams(params);
    setShowSuggestions(false);
  };

  // Navigate directly to the selected movie's details page
  const handleSuggestionClick = (
    movie: Movie
  ) => {
    navigate(`/movie/${movie.id}`);
    setShowSuggestions(false);
  };

  // Handle keyboard interactions for the search input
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

  // Show existing suggestions again when the input
  // receives focus
  const handleFocus = () => {
    if (
      value.trim() &&
      suggestions.length > 0
    ) {
      setShowSuggestions(true);
    }
  };
  
  // Clear the local search state and remove the
  // search parameter when currently on the home page
  const clearSearch = () => {
    setValue("");
    setSuggestions([]);
    setSuggestionError(false);
    setShowSuggestions(false);

    if (location.pathname === "/") {
      const params = new URLSearchParams(
        searchParams
      );

      params.delete("search");
      params.set("page", "1");

      setSearchParams(params);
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
              <Loading message="Searching..." />
            )}

            {!loading && suggestionError && (
              <ErrorMessage message="Unable to load suggestions." />
            )}

            {!loading &&
              !suggestionError &&
              suggestions.length === 0 && (
                <ErrorMessage message="No movies found." />
            )}

            {!loading &&
              !suggestionError &&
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
              !suggestionError &&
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