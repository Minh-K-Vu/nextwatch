import type { CastMember, Movie, MovieDetails, Genre} from "@/types/movie";
export { getTmdbImageUrl } from "@/lib/images";

const TMDB_BASE_URL = "https://api.themoviedb.org/3";

type TmdbMovieSummary = {
    id: number;
    title?: string;
    name?: string;
    overview: string;
    release_date?: string;
    first_air_date?: string;
    vote_average: number;
    poster_path: string | null;
    genre_ids?: number[];
}

type TmdbGenreListResponse = {
    genres: TmdbGenre[];
}

type TmdbGenre = {
    id: number;
    name: string;
}

type TmdbCastMember = {
    id: number;
    name: string;
    character: string;
    profile_path: string | null;
}

type TmdbMovieDetails = {
    id: number;
    title: string;
    overview: string;
    release_date: string;
    vote_average: number;
    poster_path: string | null;
    backdrop_path: string | null;
    runtime: number | null;
    tagline: string | null;
    genres: TmdbGenre[];
    credits: {
        cast: TmdbCastMember[];
    };
    similar: {
        results: TmdbMovieSummary[];
    };
}

type TmdbListResponse = {
    page: number;
    results: TmdbMovieSummary[];
    total_pages: number;
    total_results: number; 
}

type TmdbTrendingMovie = {
    id: number;
    title?: string;
    name?: string;
    overview: string;
    release_date?: string;
    first_air_date?: string;
    vote_average: number;
    poster_path: string | null;
    genre_ids: number[];
};

type TmdbTrendingResponse = {
    results: TmdbTrendingMovie[];
};

export type MovieSearchResult = {
    movies: Movie[];
    page: number;
    totalPages: number;
    totalResults: number;
}

async function tmdbFetch<T>(endpoint: string): Promise<T> {
    const token = process.env.TMDB_ACCESS_TOKEN;

    if (!token) {
        throw new Error("Missing TMDB_ACCESS_TOKEN in .env.local");
    }

    const response = await fetch(`${TMDB_BASE_URL}${endpoint}`, {
        headers: {
            Authorization: `Bearer ${token}`,
            accept: "application/json",
        },
        next: {
            revalidate: 3600,
        }
    });

    if (!response.ok) {
        throw new Error(`TMDb request failed: ${response.status}`);
    }

    return response.json(); 
}

function mapTmdbMovieToMovie(movie: TmdbMovieSummary): Movie {
    return {
        id: movie.id,
        title: movie.title ?? movie.name ?? "Untitled",
        overview: movie.overview,
        releaseDate: movie.release_date ?? movie.first_air_date ?? "Unknown",
        voteAverage: movie.vote_average,
        posterPath: movie.poster_path,
        genres: movie.genre_ids?.map((genreId) => `Genre ${genreId}`) ?? [],
    }
}


function mapTmdbCastMemberToCastMember(castMember: TmdbCastMember): CastMember {
  return {
    id: castMember.id,
    name: castMember.name,
    character: castMember.character,
    profilePath: castMember.profile_path,
  };
}


export async function getTrendingMovies(): Promise<Movie[]> {
  const data = await tmdbFetch<TmdbListResponse>(
    "/trending/movie/week?language=en-US"
  );

  return data.results.map(mapTmdbMovieToMovie);
}

export async function getMovieDetails(movieId: number): Promise<MovieDetails> {
  const movie = await tmdbFetch<TmdbMovieDetails>(
    `/movie/${movieId}?language=en-US&append_to_response=credits,similar`
  );

  return {
    id: movie.id,
    title: movie.title,
    overview: movie.overview,
    releaseDate: movie.release_date,
    voteAverage: movie.vote_average,
    posterPath: movie.poster_path,
    backdropPath: movie.backdrop_path,
    runtime: movie.runtime,
    tagline: movie.tagline,
    genres: movie.genres.map((genre) => genre.name),
    cast: movie.credits.cast.slice(0, 8).map(mapTmdbCastMemberToCastMember),
    similarMovies: movie.similar.results.slice(0, 6).map(mapTmdbMovieToMovie),
  };
}

export async function searchMovies(
    query: string,
    page: number
): Promise<MovieSearchResult> {
    if (!query.trim()) {
        return {
            movies: [],
            page: 1,
            totalPages: 0,
            totalResults: 0.
        };
    }

    const safePage = Math.max(1, page);

    const encodedQuery = encodeURIComponent(query);

    const data = await tmdbFetch<TmdbListResponse>(
        `/search/movie?query=${encodedQuery}&language=en-US&include_adult=false`
    );

    return {
        movies: data.results.map(mapTmdbMovieToMovie),
        page: data.page,
        totalPages: data.total_pages,
        totalResults: data.total_results,
    };
}

export async function getMovieGenres(): Promise<Genre[]> {
    const data = await tmdbFetch<TmdbGenreListResponse>(
        "/genre/movie/list?language=en-US"
    );

    return data.genres.map((genre) => ({
        id: genre.id,
        name: genre.name,
    }));
}

export async function getRecommendedMoviesByGenre(
    genreId: number
): Promise<Movie[]> {
    const data = await tmdbFetch<TmdbListResponse>(
        `/discover/movie?language=en-US&include_adult=false&sort_by=vote_average.desc&vote_count.gte=1000&with_genres=${genreId}&page=1`
    );
    return data.results.slice(0, 6).map(mapTmdbMovieToMovie);
}

export async function getMovieRecommendations(
    movieId: number
): Promise<Movie[]> {
    const data = await tmdbFetch<TmdbListResponse>(
        `/movie/${movieId}/recommendations?language=en-US&page=1`
    );

    return data.results.map(mapTmdbMovieToMovie);
}