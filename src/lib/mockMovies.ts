import type { Movie } from "@/types/movie";

export const mockMovies: Movie[] = [
  {
    id: 1,
    title: "Interstellar",
    overview:
      "A team of explorers travel through a wormhole in space in an attempt to save humanity.",
    releaseDate: "2014-11-07",
    voteAverage: 8.7,
    posterPath: null,
    genres: ["Sci-Fi", "Adventure", "Drama"],
  },
  {
    id: 2,
    title: "The Dark Knight",
    overview:
      "Batman faces the Joker, a criminal mastermind who wants to create chaos in Gotham City.",
    releaseDate: "2008-07-18",
    voteAverage: 9.0,
    posterPath: null,
    genres: ["Action", "Crime", "Drama"],
  },
  {
    id: 3,
    title: "Spirited Away",
    overview:
      "A young girl enters a mysterious world of spirits and must find a way to save her parents.",
    releaseDate: "2001-07-20",
    voteAverage: 8.6,
    posterPath: null,
    genres: ["Animation", "Fantasy", "Adventure"],
  },
];

export function getMockMovieById(id: number) {
  return mockMovies.find((movie) => movie.id === id);
}

export function getRecommendedMockMovies(currentMovieId: number) {
  return mockMovies.filter((movie) => movie.id !== currentMovieId);
}
