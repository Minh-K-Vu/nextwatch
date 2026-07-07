import type { Movie } from "@/types/movie";

const MOVIE_INTERACTIONS_STORAGE_KEY = "nextwatch-movie-interactions";

export type MoviePreference = "liked" | "disliked" | null;

export type MovieInteraction = {
  movie: Movie;
  isWatched: boolean;
  preference: MoviePreference;
  updatedAt: string;
};

function isBrowser() {
  return typeof window !== "undefined";
}

export function getMovieInteractions(): MovieInteraction[] {
  if (!isBrowser()) {
    return [];
  }

  const storedInteractions = localStorage.getItem(
    MOVIE_INTERACTIONS_STORAGE_KEY,
  );

  if (!storedInteractions) {
    return [];
  }

  try {
    const parsedInteractions = JSON.parse(storedInteractions);

    if (!Array.isArray(parsedInteractions)) {
      return [];
    }

    return parsedInteractions as MovieInteraction[];
  } catch {
    return [];
  }
}

function saveMovieInteractions(interactions: MovieInteraction[]) {
  localStorage.setItem(
    MOVIE_INTERACTIONS_STORAGE_KEY,
    JSON.stringify(interactions)
  );
}

export function getMovieInteraction(movieId: number) {
  const interactions = getMovieInteractions();

  return interactions.find((interaction) => interaction.movie.id === movieId);
}

function upsertMovieInteraction(
  movie: Movie,
  changes: Partial<Pick<MovieInteraction, "isWatched" | "preference">>
) {
  const interactions = getMovieInteractions();

  const existingInteraction = interactions.find(
    (interaction) => interaction.movie.id === movie.id
  );

  const updatedInteraction: MovieInteraction = {
    movie,
    isWatched: changes.isWatched ?? existingInteraction?.isWatched ?? false,
    preference: changes.preference ?? existingInteraction?.preference ?? null,
    updatedAt: new Date().toISOString(),
  };

  const updatedInteractions = existingInteraction
    ? interactions.map((interaction) =>
        interaction.movie.id === movie.id ? updatedInteraction : interaction
      )
    : [...interactions, updatedInteraction];

  saveMovieInteractions(updatedInteractions);

  return updatedInteraction;
}

export function toggleWatched(movie: Movie) {
  const existingInteraction = getMovieInteraction(movie.id);

  return upsertMovieInteraction(movie, {
    isWatched: !(existingInteraction?.isWatched ?? false),
  });
}

export function toggleMoviePreference(
  movie: Movie,
  preference: Exclude<MoviePreference, null>
) {
  const existingInteraction = getMovieInteraction(movie.id);

  const nextPreference =
    existingInteraction?.preference === preference ? null : preference;

  return upsertMovieInteraction(movie, {
    preference: nextPreference,
  });
}