"use client";
import { scoreRecommendedMovies } from "@/lib/recommendationScoring";
import { useEffect, useState } from "react";
import MovieGrid from "@/components/MovieGrid";
import { getWatchlistMovies } from "@/lib/watchlist";
import type { Movie } from "@/types/movie";
import { getMovieInteractions } from "@/lib/movieInteractions";

type RecommendationResponse = {
  movies: Movie[];
};

function getUniqueMovieIds(movieIds: number[]) {
  return Array.from(new Set(movieIds));
}

export function WatchlistRecommendations() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [recommendationSource, setRecommendationSource] = useState<
    "liked" | "watchlist" | "none"
  >("none");

  useEffect(() => {
    async function loadRecommendations() {
      const watchlistMovies = getWatchlistMovies();
      const interactions = getMovieInteractions();

      const likedMovieIds = interactions
        .filter((interaction) => interaction.preference === "liked")
        .map((interaction) => interaction.movie.id);

      const dislikedMovieIds = interactions
        .filter((interaction) => interaction.preference === "disliked")
        .map((interaction) => interaction.movie.id);

      const watchedMovieIds = interactions
        .filter((interaction) => interaction.isWatched)
        .map((interaction) => interaction.movie.id);

      const watchlistMovieIds = watchlistMovies.map((movie) => movie.id);

      const seedMovieIds =
        likedMovieIds.length > 0 ? likedMovieIds : watchlistMovieIds;

      setRecommendationSource(
        likedMovieIds.length > 0
          ? "liked"
          : watchlistMovieIds.length > 0
            ? "watchlist"
            : "none",
      );

      if (seedMovieIds.length === 0) {
        setMovies([]);
        setIsLoading(false);
        return;
      }

      const excludedMovieIds = getUniqueMovieIds([
        ...watchlistMovieIds,
        ...watchedMovieIds,
        ...dislikedMovieIds,
      ]);

      const params = new URLSearchParams();

      params.set("seedMovieIds", seedMovieIds.slice(0, 3).join(","));
      params.set("excludedMovieIds", excludedMovieIds.join(","));

      try {
        const response = await fetch(
          `/api/recommendations?${params.toString()}`,
        );

        if (!response.ok) {
          throw new Error("Failed to load recommendations.");
        }

        const data = (await response.json()) as RecommendationResponse;

        // Score the API candidates using the user's local preference data.
        const scoredMovies = scoreRecommendedMovies({
          candidateMovies: data.movies,
          interactions,
          watchlistMovies,
        });

        setMovies(scoredMovies);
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
          Like a few movies or add movies to your watchlist so we can suggest
          what to watch next.
        </p>
      </div>
    );
  }

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold">
          Recommended from your preferences
        </h2>

        <p className="mt-1 text-gray-400">
          {recommendationSource === "liked"
            ? "These movies are based on movies you liked."
            : "These movies are based on your watchlist."}
        </p>
      </div>

      <MovieGrid movies={movies} />
    </section>
  );
}
