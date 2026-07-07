import type { Movie } from "@/types/movie";

const WATCHLIST_STORAGE_KEY = "nextwatch-watchlist";

export type WatchListMovie = Movie & {
    addedAt: string;
}

function isBrowser() {
    return typeof window !== "undefined";
}

export function getWatchlistMovies(): WatchListMovie[] {
    if (!isBrowser()){
        return [];
    }

    const storedWatchList = localStorage.getItem(WATCHLIST_STORAGE_KEY);

    if (!storedWatchList) {
        return [];
    }

    try {
        return JSON.parse(storedWatchList) as WatchListMovie[];
    } catch {
        return [];
    }
}

export function saveWatchListMovies(movies: WatchListMovie[]){
    localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(movies));
}

export function isMovieInWatchList(movieId: number) {
    const movies = getWatchlistMovies();
    return movies.some((movie) => movie.id === movieId);
}

export function addMovieToWatchList(movie: Movie) {
    const movies = getWatchlistMovies();

    const alreadyExists = movies.some((watchlistMovie) => watchlistMovie.id === movie.id);

    if (alreadyExists) {
        return movies;
    }

    const updatedMovies: WatchListMovie[] = [
        ...movies,
        {
            ...movie,
            addedAt: new Date().toISOString(),
        }
    ]
    saveWatchListMovies(updatedMovies);
    return updatedMovies;
}

export function removeMovieFromWatchList(movieId: number) {
    const movies = getWatchlistMovies();

    const updatedMovies = movies.filter((movie) => movie.id !== movieId);

    saveWatchListMovies(updatedMovies);

    return updatedMovies;
}