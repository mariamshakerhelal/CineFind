import {BrowserRouter, Routes, Route, useLocation, Link,} from "react-router-dom";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import { ThemeProvider, useTheme } from "./components/Theme";
import "./styles/App.css";

function Navigation() {
  const location = useLocation();
  const { toggleTheme, theme } = useTheme();

  return (
    <header className="navbar">
      <Link to="/" className="navbar-logo">
        CineFind
      </Link>

      <div className="navbar-search">
        <SearchBar />
      </div>

      {location.pathname === "/" && (
        <div className="navbar-category">
          <CategoryFilter />
        </div>
      )}

      <button
        className="theme-button"
        onClick={toggleTheme}
      >
        {theme === "dark" ? "☀ Light" : "☾ Dark"}
      </button>
    </header>
  );
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Navigation />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
