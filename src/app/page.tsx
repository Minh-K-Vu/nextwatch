import MovieGrid from "@/components/MovieGrid";
import { GenreFilter } from "@/components/GenreFilter"
import { 
  getTrendingMovies,
  getMovieGenres,
  getRecommendedMoviesByGenre,
} from "@/lib/tmdb";

type HomePageProps = {
  searchParams: Promise<{
    genre?: string | string[];
  }>;
}

function getSelectedGenreId(
  genre: string | string[] | undefined,
  fallbackGenreId: number,
) {
  const genreValue = Array.isArray(genre) ? genre[0] : genre;
  const genreId = Number(genreValue);

  if (Number.isNaN(genreId)) {
    return fallbackGenreId;
  }

  return genreId;
}

export default async function Home({ searchParams } : HomePageProps) {
  const params = await searchParams;

  const [trendingMovies, genres] = await Promise.all([
    getTrendingMovies(),
    getMovieGenres(),
  ])

  const fallbackGenreId = genres[0]?.id ?? 28;
  const selectedGenreId = getSelectedGenreId(params.genre, fallbackGenreId);

  const selectedGenre =
    genres.find((genre) => genre.id === selectedGenreId) ?? genres[0];

  const recommendedMovies = selectedGenre
    ? await getRecommendedMoviesByGenre(selectedGenre.id)
    : [];

  return (

    <section className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-wide text-gray-400">
          Movie discovery app
        </p>

        <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-6xl">
          Find your next watch.
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-gray-300">
          NextWatch helps you discover movies, build a watchlist, and get
          recommendations based on your movie preferences.
        </p>
      </div>
      <section className="space-y-4 rounded-xl border border-gray-800 bg-gray-950 p-6">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-gray-400">
            Recommendation engine
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            Suggest your next watch
          </h2>

          <p className="mt-2 text-gray-400">
            Choose a genre and we will recommend highly rated movies using TMDb
            data.
          </p>
        </div>
        <GenreFilter genres={genres} selectedGenreId={selectedGenre?.id ?? 0} />
        <div className="space-y-4 pt-4">
          <div>
            <h3 className="text-xl font-semibold">
              Recommended {selectedGenre ? `${selectedGenre.name} movies` : "movies"}
            </h3>

            <p className="mt-1 text-gray-400">
              These recommendations are based on genre, rating, and vote count.
            </p>
          </div>

          <MovieGrid movies={recommendedMovies} />
        </div>
      </section>

      <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold">Trending movies</h2>
            <p className="mt-1 text-gray-400">
              Movies currently trending this week from TMDb.
            </p>
          </div>

        <MovieGrid movies={trendingMovies} />
      </section>
    </section>
  );
}
