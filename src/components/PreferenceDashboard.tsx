"use client";

import { useEffect, useMemo, useState } from "react";
import  MovieGrid  from "@/components/MovieGrid";
import { getMovieInteractions, type MovieInteraction } from "@/lib/movieInteractions";
import { getWatchlistMovies, type WatchListMovie } from "@/lib/watchlist";

type GenreCount = {
  genre: string;
  count: number;
};

function getTopGenres(
  interactions: MovieInteraction[],
  watchlistMovies: WatchListMovie[]
): GenreCount[] {
  const genreCounts = new Map<string, number>();

  const movies = [
    ...watchlistMovies,
    ...interactions.map((interaction) => interaction.movie),
  ];

  for (const movie of movies) {
    for (const genre of movie.genres) {
      const currentCount = genreCounts.get(genre) ?? 0;
      genreCounts.set(genre, currentCount + 1);
    }
  }

  return Array.from(genreCounts.entries())
    .map(([genre, count]) => ({
      genre,
      count,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
}

export function PreferenceDashboard() {
  const [interactions, setInteractions] = useState<MovieInteraction[]>([]);
  const [watchlistMovies, setWatchlistMovies] = useState<WatchListMovie[]>([]);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    setInteractions(getMovieInteractions());
    setWatchlistMovies(getWatchlistMovies());
    setHasLoaded(true);
  }, []);

  const watchedMovies = useMemo(
    () =>
      interactions
        .filter((interaction) => interaction.isWatched)
        .map((interaction) => interaction.movie),
    [interactions]
  );

  const likedMovies = useMemo(
    () =>
      interactions
        .filter((interaction) => interaction.preference === "liked")
        .map((interaction) => interaction.movie),
    [interactions]
  );

  const dislikedMovies = useMemo(
    () =>
      interactions
        .filter((interaction) => interaction.preference === "disliked")
        .map((interaction) => interaction.movie),
    [interactions]
  );

  const topGenres = useMemo(
    () => getTopGenres(interactions, watchlistMovies),
    [interactions, watchlistMovies]
  );

  if (!hasLoaded) {
    return (
      <div className="rounded-xl border border-gray-800 bg-gray-950 p-6">
        <p className="text-gray-400">Loading your preferences...</p>
      </div>
    );
  }

  const hasNoData =
    watchlistMovies.length === 0 &&
    watchedMovies.length === 0 &&
    likedMovies.length === 0 &&
    dislikedMovies.length === 0;

  if (hasNoData) {
    return (
      <div className="rounded-xl border border-gray-800 bg-gray-950 p-6">
        <h2 className="text-lg font-semibold">No preference data yet</h2>

        <p className="mt-2 text-gray-400">
          Add movies to your watchlist, mark movies as watched, or like/dislike
          movies to build your preference profile.
        </p>
      </div>
    );
  }

  return (
    <section className="space-y-10">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-gray-800 bg-gray-950 p-5">
          <p className="text-sm text-gray-400">Watchlist</p>
          <p className="mt-2 text-3xl font-bold">{watchlistMovies.length}</p>
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-950 p-5">
          <p className="text-sm text-gray-400">Watched</p>
          <p className="mt-2 text-3xl font-bold">{watchedMovies.length}</p>
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-950 p-5">
          <p className="text-sm text-gray-400">Liked</p>
          <p className="mt-2 text-3xl font-bold">{likedMovies.length}</p>
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-950 p-5">
          <p className="text-sm text-gray-400">Disliked</p>
          <p className="mt-2 text-3xl font-bold">{dislikedMovies.length}</p>
        </div>
      </div>

      <section className="rounded-xl border border-gray-800 bg-gray-950 p-6">
        <h2 className="text-2xl font-semibold">Top genres</h2>

        <p className="mt-2 text-gray-400">
          These genres appear most often in your watchlist and movie
          interactions.
        </p>

        {topGenres.length > 0 ? (
          <div className="mt-5 space-y-3">
            {topGenres.map((genre) => (
              <div
                key={genre.genre}
                className="flex items-center justify-between rounded-lg bg-gray-900 px-4 py-3"
              >
                <span className="font-medium">{genre.genre}</span>
                <span className="text-sm text-gray-400">
                  {genre.count} movie{genre.count === 1 ? "" : "s"}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-gray-400">No genre data available yet.</p>
        )}
      </section>

      {likedMovies.length > 0 ? (
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold">Movies you liked</h2>
            <p className="mt-1 text-gray-400">
              These are strong signals for future recommendations.
            </p>
          </div>

          <MovieGrid movies={likedMovies} />
        </section>
      ) : null}

      {watchedMovies.length > 0 ? (
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold">Movies you watched</h2>
            <p className="mt-1 text-gray-400">
              These help the app avoid recommending movies you have already
              seen.
            </p>
          </div>

          <MovieGrid movies={watchedMovies} />
        </section>
      ) : null}
    </section>
  );
}