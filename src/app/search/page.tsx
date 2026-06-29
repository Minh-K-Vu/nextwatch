import MovieGrid from "@/components/MovieGrid";
import { searchMovies } from "@/lib/tmdb"

type SearchPageProps = {
  searchParams: Promise<{
    query?: string;
  }>;
};

export default async function SearchPage({ searchParams } : SearchPageProps) {
  const { query = "" } = await searchParams;
  const movies = query ? await searchMovies(query) : [];
  return (
    <section className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Search Movies</h1>

        <p className="mt-3 text-gray-400">
          Search for movies by title using TMDb data.
        </p>
      </div>
      <form action="/search" className="flex gap-3">
        <input
          type="text"
          name="query"
          placeholder="Search for a movie..."
          defaultValue={query}
          className="w-full rounded-lg border border-gray-700 bg-gray-950 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-gray-400"
        />

        <button
          type="submit"
          className="rounded-lg bg-white px-5 py-3 font-medium text-black transition hover:bg-gray-200"
        >
          Search
        </button>
      </form>
      {query ? (
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">
            Results for &quot;{query}&quot;
          </h2>

          {movies.length > 0 ? (
            <MovieGrid movies={movies} />
          ) : (
            <p className="text-gray-400">No movies found.</p>
          )}
        </section>
      ) : (
        <p className="text-gray-400">
          Type a movie name above to start searching.
        </p>
      )}
    </section>
  );
}
