import Link from "next/link";
import { notFound } from "next/navigation";
import MovieGrid from "@/components/MovieGrid";
import { getMockMovieById, getRecommendedMockMovies } from "@/lib/mockMovies";

type MovieDetailsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function MovieDetailsPage(
    { params }: MovieDetailsPageProps) {
    const { id } = await params;
    const movieId = Number(id);
    const movie = getMockMovieById(movieId);

    if (!movie) {
        notFound();
    }
    const recommendedMovies = getRecommendedMockMovies(movieId);

    return (
        <section className="space-y-10">
            <Link href="/" className="text-sm text-gray-400 hover:text-white">
                ← Back to movies
            </Link>
            <div className="grid gap-8 md:grid-cols-[280px_1fr]">
                <div className="flex aspect-[2/3] items-center justify-center rounded-xl bg-gray-900">
                    <span className="px-4 text-center text-3xl font-bold text-gray-600">
                    {movie.title}
                    </span>
                </div>
                <div className="space-y-6">
                    <div>
                        <p className="text-sm font-medium uppercase tracking-wide text-gray-400">
                        Movie details
                        </p>

                        <h1 className="mt-3 text-4xl font-bold">{movie.title}</h1>

                        <p className="mt-2 text-gray-400">
                        Released {movie.releaseDate} • ⭐ {movie.voteAverage.toFixed(1)}
                        </p>
                    </div>  
                    <p className="max-w-3xl text-lg leading-8 text-gray-300">
                        {movie.overview}
                    </p>
                    <div>
                        <h2 className="text-xl font-semibold">Genres</h2>

                        <div className="mt-3 flex flex-wrap gap-2">
                            {movie.genres.map((genre) => (
                            <span
                                key={genre}
                                className="rounded-full bg-gray-800 px-3 py-1 text-sm text-gray-300"
                            >
                            {genre}
                            </span>
                            ))}
                        </div> 
                    </div>
                    <button className="rounded-lg bg-white px-5 py-3 font-medium text-black transition hover:bg-gray-200">
                    Add to watchlist
                    </button>
                </div>                     
            </div>
            <section className="space-y-4">
                <div>
                    <h2 className="text-2xl font-semibold">You might also like</h2>
                    <p className="mt-1 text-gray-400">
                    For now, these are placeholder recommendations. Later, this section
                    will use your watchlist and preferences.
                    </p>
                </div>

                <MovieGrid movies={recommendedMovies} />
            </section>
        </section>
    )
};
