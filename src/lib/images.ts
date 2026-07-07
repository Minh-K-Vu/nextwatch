const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export function getTmdbImageUrl(path: string | null) {
    if (!path) {
        return null;
    }

    return `${TMDB_IMAGE_BASE_URL}${path}`;
}
