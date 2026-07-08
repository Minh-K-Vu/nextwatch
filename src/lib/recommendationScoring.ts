import type { Movie } from "@/types/movie";
import type { MovieInteraction } from "@/lib/movieInteractions";
import type { WatchListMovie } from "@/lib/watchlist";

type ScoredMovie = Movie & {
  recommendationScore: number;
};

// A function that passes through an array of movies to find the genres and genre counts.

function getGenreCounts(movies: Movie[]) {
  const genreCounts = new Map<string, number>();

  for (const movie of movies) {
    for (const genre of movie.genres) {
      const currentCount = genreCounts.get(genre) ?? 0;
      genreCounts.set(genre, currentCount + 1);
    }
  }
  return genreCounts;
}

// A function calculate the score of the genres
// - If a genre has more likes it scores higher than the movie ranks higher

function getGenreScore(movie: Movie, likedGenreCounts: Map<string, number>) {
  let score = 0;
  for (const genre of movie.genres) {
    const likedCount = likedGenreCounts.get(genre) ?? 0;

    score += likedCount * 8;
  }

  return score;
}

// Calculate the score of a movie based on:
// Vote Score
// Vote Count
// Popularity

function getQualityScore(movie: Movie) {
  const voteAverage = movie.voteAverage ?? 0;
  const voteCount = movie.voteCount ?? 0;
  const popularity = movie.popularity ?? 0;

  const ratingScore = voteAverage * 10;
  //Vote count gives confidence
  //log10 stops huge vote counts from dominating the score;
  const voteConfidenceScore = Math.log10(voteCount + 1) * 8;
  //Popularity score
  const popularScore = Math.min(popularity, 100) * 0.2;
  return ratingScore + voteConfidenceScore + popularScore;
}

// Checks if a movie share the genre of a set of genres

function hasSharedGenre(movie: Movie, genreSet: Set<string>) {
  return movie.genres.some((genre) => genreSet.has(genre));
}

// Function that finds the recommended movies

export function scoreRecommendedMovies({
  candidateMovies,
  interactions,
  watchlistMovies,
}: {
  candidateMovies: Movie[];
  interactions: MovieInteraction[];
  watchlistMovies: WatchListMovie[];
}): Movie[] {
  // Find liked movies from interactions
  const likedMovies = interactions
    .filter((interaction) => interaction.preference == "liked")
    .map((interaction) => interaction.movie);
  // Find disliked movies from interactions
  const dislikedMovies = interactions
    .filter((interaction) => interaction.preference == "disliked")
    .map((interaction) => interaction.movie);
  // Find watched movies from interactions
  const watchedMoviesIds = new Set(interactions
    .filter((interaction) => interaction.isWatched)
    .map((interaction) => interaction.movie.id))

  const watchlistMovieIds = new Set(watchlistMovies.map((movie) => movie.id));
  const dislikedMovieIds = new Set(dislikedMovies.map((movie) => movie.id));
  // Based on the likedMovies
  const likedGenreCounts = getGenreCounts(likedMovies);
  const dislikedGenres = new Set(
    dislikedMovies.flatMap((movie) => movie.genres),
  );

  const scoredMovies: ScoredMovie[] = [];

  for (const movie of  candidateMovies) {
    // Exclude movies that is already watched
    if (watchedMoviesIds.has(movie.id)){
        continue;
    }
    // Exclude movies that is already in the watchlist
    if (watchlistMovieIds.has(movie.id)){
        continue;
    }
    // Exclude movies that is disliked
    if (dislikedMovieIds.has(movie.id)){
        continue;
    }

    let score = 0;
    
    //Score is based on the quality score of the movie
    score += getQualityScore(movie);
    //Score is based on the movie being in the same liked genre
    score += getGenreScore(movie, likedGenreCounts);
    //Score is reduced if the genre is in the disliked

    if (hasSharedGenre(movie, dislikedGenres)) {
        score -= 20;
    }

    scoredMovies.push({
        ...movie,
        recommendationScore: score,
    })
  }
  return scoredMovies
        .sort((a, b) => b.recommendationScore - a.recommendationScore)
        .slice(0, 6)
        .map(({ recommendationScore, ...movie }) => movie);
}
