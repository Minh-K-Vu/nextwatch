"use client";

import { useEffect, useState } from "react";
import type { Movie } from "@/types/movie";
import {
  getMovieInteraction,
  toggleMoviePreference,
  toggleWatched,
  type MoviePreference,
} from "@/lib/movieInteractions";

type MovieInteractionButtonsProps = {
  movie: Movie;
};

export function MovieInteractionButtons({
  movie,
}: MovieInteractionButtonsProps) {
  const [isWatched, setIsWatched] = useState(false);
  const [preference, setPreference] = useState<MoviePreference>(null);

  useEffect(() => {
    const interaction = getMovieInteraction(movie.id);

    setIsWatched(interaction?.isWatched ?? false);
    setPreference(interaction?.preference ?? null);
  }, [movie.id]);

  function handleToggleWatched() {
    const updatedInteraction = toggleWatched(movie);

    setIsWatched(updatedInteraction.isWatched);
  }

  function handleTogglePreference(
    nextPreference: Exclude<MoviePreference, null>
  ) {
    const updatedInteraction = toggleMoviePreference(movie, nextPreference);

    setPreference(updatedInteraction.preference);
  }

  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        onClick={handleToggleWatched}
        className={
          isWatched
            ? "rounded-lg bg-blue-500 px-5 py-3 font-medium text-white transition hover:bg-blue-400"
            : "rounded-lg border border-gray-700 px-5 py-3 font-medium text-white transition hover:bg-gray-900"
        }
      >
        {isWatched ? "Watched" : "Mark as watched"}
      </button>

      <button
        type="button"
        onClick={() => handleTogglePreference("liked")}
        className={
          preference === "liked"
            ? "rounded-lg bg-red-500 px-5 py-3 font-medium text-white transition hover:bg-green-400"
            : "rounded-lg border border-gray-700 px-5 py-3 font-medium text-white transition hover:bg-gray-900"
        }
      >
        👍 Like
      </button>

      <button
        type="button"
        onClick={() => handleTogglePreference("disliked")}
        className={
          preference === "disliked"
            ? "rounded-lg bg-red-500 px-5 py-3 font-medium text-white transition hover:bg-red-400"
            : "rounded-lg border border-gray-700 px-5 py-3 font-medium text-white transition hover:bg-gray-900"
        }
      >
        👎 Dislike
      </button>
    </div>
  );
}