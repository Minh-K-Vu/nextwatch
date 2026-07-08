export type Movie = {
  id: number;
  title: string;
  overview: string;
  releaseDate: string;
  voteAverage: number;
  posterPath: string | null;
  genres: string[];

  voteCount?: number;
  popularity?: number;
};

export type CastMember = {
  id: number;
  name: string;
  character: string;
  profilePath: string | null;
}

export type MovieDetails = Movie & {
  runtime: number | null;
  tagline: string | null;
  backdropPath: string | null;
  cast: CastMember[];
  similarMovies: Movie[];
}

export type Genre = {
  id: number;
  name: string;
}