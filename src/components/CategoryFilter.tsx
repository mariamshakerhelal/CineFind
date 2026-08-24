import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { getMovieGenres } from "../services/api";
import "../styles/CategoryFilter.css";

function CategoryFilter() {
  const [searchParams, setSearchParams] =
    useSearchParams();

  const selectedGenre =
    searchParams.get("genre") || "";

  const { data } = useQuery({
    queryKey: ["movieGenres"],
    queryFn: getMovieGenres,
  });

  const genres = data?.genres || [];

  const handleChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const value = event.target.value;
    const params = new URLSearchParams(
      searchParams
    );

    if (value) {
      params.set("genre", value);
    } else {
      params.delete("genre");
    }

    params.set("page", "1");

    setSearchParams(params);
  };

  return (
    <div className="category-filter">
      <select
        value={selectedGenre}
        onChange={handleChange}
        aria-label="Filter movies by category"
      >
        <option value="">
          All Categories
        </option>

        {genres.map((genre) => (
          <option
            key={genre.id}
            value={genre.id}
          >
            {genre.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CategoryFilter;