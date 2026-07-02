import MovieGrid from "@/components/MovieGrid";
import { searchMovies } from "@/lib/tmdb"
import { SearchForm } from "@/components/SearchForm";
import { Pagination } from "@/components/Pagination";

type SearchPageProps = {
  searchParams: Promise<{
    query?: string | string [];
    page?: string | string [];
  }>;
};

function getSearchQuery(query: string | string[] | undefined) {
  if (Array.isArray(query)) {
    return query[0]?.trim() ?? "";
  }

  return query?.trim() ?? "";
}

function getPageNumber(page: string | string[] | undefined) {
  const pageValue = Array.isArray(page) ? page[0] : page;
  const pageNumber = Number(pageValue ?? "1");

  if (Number.isNaN(pageNumber) || pageNumber < 1){
    return 1;
  }

  return pageNumber;
}

export default async function SearchPage({ searchParams } : SearchPageProps) {
  const params = await searchParams;
  const query = getSearchQuery(params.query);
  const page = getPageNumber(params.page);
  const searchResult = query ? await searchMovies(query, page) 
  : {
    movies: [],
    page: 1,
    totalPages: 0,
    totalResults: 0,

  };
  return (
    <section className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Search Movies</h1>

        <p className="mt-3 text-gray-400">
          Search for movies by title using TMDb data.
        </p>
      </div>

      <SearchForm query={query} />

      {query ? (
        <section className="space-y-4">
          <div> 
            <h2 className="text-2xl font-semibold">
              Results for &quot;{query}&quot;
            </h2>
            <p className="mt-1 text-gray-400">
              Found {searchResult.totalResults} result
              {searchResult.totalResults === 1 ? "" : "s"}.
            </p>
          </div>
          {searchResult.movies.length > 0 ? (
            <>
            <MovieGrid movies={searchResult.movies} />
            
            <Pagination
              query={query}
              currentPage={searchResult.page}
              totalPages={searchResult.totalPages}
            />
            </>
          ) : (
            <div className="rounded-xl border border-gray-800 bg-gray-950 p-6">
              <h3 className="text-lg font-semibold">No movies found.</h3>
              
              <p className="mt-2 text-gray-400">
                Try searching for a different movie title.
              </p>
            </div>
          )}
        </section>
      ) : (
        <div className="rounded-xl border border-gray-800 bg-gray-950 p-6">
          <h2 className="text-lg font-semibold">Start searching</h2>

          <p className="mt-2 text-gray-400">
            Type a movie name above to find real movies from TMDb.
          </p>
        </div>
      )}
    </section>
  );
}
