"use client";

import { useEffect, useState } from "react";
import MovieGrid from "@/components/MovieGrid";
import { getWatchlistMovies } from "@/lib/watchlist";
import type { Movie } from "@/types/movie";

type RecommendationResponse = {
  movies: Movie[];
};

export function WatchlistRecommendations() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadRecommendations() {
      const watchlistMovies = getWatchlistMovies();

      if (watchlistMovies.length === 0) {
        setMovies([]);
        setIsLoading(false);
        return;
      }

      const movieIds = watchlistMovies
        .slice(0, 3)
        .map((movie) => movie.id)
        .join(",");

      try {
        const response = await fetch(
          `/api/recommendations?movieIds=${movieIds}`,
        );

        if (!response.ok) {
          throw new Error("Failed to load recommendations.");
        }

        const data = (await response.json()) as RecommendationResponse;

        setMovies(data.movies);
      } catch {
        setErrorMessage("Could not load recommendations right now.");
      } finally {
        setIsLoading(false);
      }
    }

    loadRecommendations();
  }, []);
  if (isLoading) {
    return (
      <div className="rounded-xl border border-gray-800 bg-gray-950 p-6">
        <p className="text-gray-400">Loading recommendations...</p>
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div className="rounded-xl border border-gray-800 bg-gray-950 p-6">
        <h2 className="text-lg font-semibold">Recommendations unavailable</h2>

        <p className="mt-2 text-gray-400">{errorMessage}</p>
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="rounded-xl border border-gray-800 bg-gray-950 p-6">
        <h2 className="text-lg font-semibold">No recommendations yet</h2>

        <p className="mt-2 text-gray-400">
          Add a few movies to your watchlist, then we can suggest similar
          movies.
        </p>
      </div>
    );
  }

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold">
          Recommended from your watchlist
        </h2>

        <p className="mt-1 text-gray-400">
          These movies are suggested based on movies you saved.
        </p>
      </div>

      <MovieGrid movies={movies} />
    </section>
  );
}
