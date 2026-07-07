"use client";

import { useEffect, useState } from "react";
import type { Movie } from "@/types/movie";
import {
  addMovieToWatchList,
  isMovieInWatchList,
  removeMovieFromWatchList,
} from "@/lib/watchlist";

type WatchlistButtonProps = {
  movie: Movie;
};

export function WatchListButton({ movie }: WatchlistButtonProps) {
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setIsSaved(isMovieInWatchList(movie.id));
  }, [movie.id]);

  function handleClick() {
    if (isSaved) {
      removeMovieFromWatchList(movie.id);
      setIsSaved(false);
      return;
    }

    addMovieToWatchList(movie);
    setIsSaved(true);
  }
  return (
    <button
      type="button"
      onClick={handleClick}
      className={
        isSaved
          ? "rounded-lg border border-gray-700 px-5 py-3 font-medium text-white transition hover:bg-gray-900"
          : "rounded-lg bg-white px-5 py-3 font-medium text-black transition hover:bg-gray-200"
      }
    >
      {isSaved ? "Remove from watchlist" : "Add to watchlist"}
    </button>
  );
}
