export type Movie = {
  id: number;
  title: string;
  overview: string;
  releaseDate: string;
  voteAverage: number;
  posterPath: string | null;
  genres: string[];
};
