import MovieGrid from "@/components/MovieGrid";
import { getTrendingMovies } from "@/lib/tmdb";

export default async function Home() {
  const movies = await getTrendingMovies();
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
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold">Trending movies</h2>
            <p className="mt-1 text-gray-400">
              Movies currently trending this week from TMDb.
            </p>
          </div>
        </div>

        <MovieGrid movies={movies} />
      </section>
    </section>
  );
}
