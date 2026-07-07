"use client";

import { useEffect, useState } from "react";
import MovieGrid from "@/components/MovieGrid";
import {
  getWatchlistMovies,
  removeMovieFromWatchList,
  type WatchListMovie,
} from "@/lib/watchlist";

export function WatchlistContent() {
  const [movies, setMovies] = useState<WatchListMovie[]>([]);

  useEffect(() => {
    setMovies(getWatchlistMovies());
  }, []);

  function handleClearWatchlist() {
    for (const movie of movies) {
      removeMovieFromWatchList(movie.id);
    }

    setMovies([]);
  }

  if (movies.length === 0) {
    return (
      <div className="rounded-xl border border-gray-800 bg-gray-950 p-6">
        <h2 className="text-lg font-semibold">Your watchlist is empty</h2>

        <p className="mt-2 text-gray-400">
          Go to a movie detail page and click “Add to watchlist”.
        </p>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <p className="text-gray-400">
          You have saved {movies.length} movie{movies.length === 1 ? "" : "s"}.
        </p>

        <button
          type="button"
          onClick={handleClearWatchlist}
          className="rounded-lg border border-gray-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-900"
        >
          Clear watchlist
        </button>
      </div>

      <MovieGrid movies={movies} />
    </section>
  );
}