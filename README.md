# CineFind 🎬

CineFind is a movie discovery website built with React and TypeScript using the TMDB API.

The project was created as part of a frontend development challenge. It lets users search for movies, browse movies by genre, move between pages of results, and open a separate details page for each movie.

## Features

* Search for movies by name
* Filter movies by genre
* Browse movies with pagination
* View movie posters, titles, and release dates
* Open a movie to view its details
* Responsive layout for different screen sizes
* Hover effects and CSS transitions
* Loading and error states
* Light and dark mode

## Built With

* React
* TypeScript
* React Router
* TanStack React Query
* CSS
* TMDB API

No UI or animation libraries were used. The styling and animations were done with CSS.

## Project Structure

```text
src/
├── components/
│   ├── CategoryFilter.tsx
│   ├── ErrorMessage.tsx
│   ├── Loading.tsx
│   ├── MovieCard.tsx
│   ├── Pagination.tsx
│   ├── image.ts
│   ├── SearchBar.tsx
│   ├── Theme.tsx
│   └── useMovies.ts
│
├── pages/
│   ├── Home.tsx
│   └── MovieDetails.tsx
│
├── services/
│   └── api.ts
│
├── styles/
│   ├── App.css
│   ├── CategoryFilter.css
│   ├── Home.css
│   ├── MovieCard.css
│   ├── MovieDetails.css
│   ├── Pagination.css
│   └── SearchBar.css
│
├── types/
│   └── movie.ts
│
├── App.tsx
├── index.tsx
└── index.css
```

## Running the Project

Clone the repository and install the dependencies:

```bash
git clone https://github.com/mariamshakerhelal/CineFind.git
cd CineFind
npm install
```

Create a `.env` file in the project root and add your TMDB API key:

```env
REACT_APP_TMDB_API_KEY=your_api_key
```

Then start the project:

```bash
npm start
```

The application will run locally on `http://localhost:3000`.

## TMDB API

The application uses the TMDB API to retrieve movie listings, search results, genres, and movie details.

The home page uses movie listing/search endpoints, while the movie details page uses a separate endpoint to retrieve more information about the selected movie.

## Approach

I kept the application split into smaller components so that each part has a clear responsibility. API requests are handled separately from the UI, while the pages are responsible for bringing the different components together. TanStack React Query is used to manage the fetched movie data.

The styling is kept in separate CSS files, with responsive layouts and simple transitions added without using external UI or animation libraries.

## Credits

Movie information and images are provided by TMDB.

This product uses the TMDB API but is not endorsed or certified by TMDB.
