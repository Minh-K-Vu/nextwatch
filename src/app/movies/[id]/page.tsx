import Link from "next/link";
import { notFound } from "next/navigation";
import MovieGrid from "@/components/MovieGrid";
import Image from "next/image"
import { getTmdbImageUrl, getMovieDetails } from "@/lib/tmdb";

type MovieDetailsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function MovieDetailsPage(
    { params }: MovieDetailsPageProps) {
    const { id } = await params;
    const movieId = Number(id);

    if (Number.isNaN(movieId)) {
        notFound();
    }

    const movie = await getMovieDetails(movieId);

    if (!movie) {
        notFound();
    }

    const posterUrl = getTmdbImageUrl(movie.posterPath);

    return (
        <section className="space-y-10">
            <Link href="/" className="text-sm text-gray-400 hover:text-white">
                ← Back to movies
            </Link>
            <div className="grid gap-8 md:grid-cols-[280px_1fr]">
                <div className="relative flex aspect-[2/3] items-center justify-center rounded-xl bg-gray-900">
                    {posterUrl ? (
                        <Image
                            src={posterUrl}
                            alt={`${movie.title} poster`}
                            fill
                            className="object-cover"
                            sizes="280px"
                            priority
                        />
                    ) : (
                        <span className="px-4 text-center text-3xl font-bold text-gray-600">
                        {movie.title}
                        </span>
                    )}       
                </div>
                <div className="space-y-6">
                    <div>
                        <p className="text-sm font-medium uppercase tracking-wide text-gray-400">
                        Movie details
                        </p>

                        <h1 className="mt-3 text-4xl font-bold">{movie.title}</h1>

                        {movie.tagline ? (
                            <p className="mt-3 text-4xl font-bold">
                                "{movie.tagline}"
                            </p>
                        ) : null }

                        <p className="mt-2 text-gray-400">
                        Released {movie.releaseDate} • ⭐ {movie.voteAverage.toFixed(1)}
                        {movie.runtime ? ` • ⭐ ${movie.runtime} minutes` : null}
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
                    Min actors listed for this movie.
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols- lg:grid-cols-4">
                    {movie.cast.map((castMember) => (
                        <article 
                            key={castMember.id}
                            className="rounded-xl border border-gray-800 bg-gray-950 p-4"
                        >
                            <h3 className="font-semibold">{castMember.name}</h3>
                            <p className="mt-1 text-sm text-gray-400">
                                {castMember.character}
                             </p>
                        </article>
                    ))}
                </div>
            </section>
            
            {movie.similarMovies.length > 0 ? (
                <section className="space-y-4">
                    <div>
                        <h2 className="text-2xl font-semibold">Similar movies</h2>
                        <p className="mt-1 text-gray-400">
                            These come from TMDB&apos;s sismilar movies data.
                        </p>
                    </div>
                <MovieGrid movies={movie.similarMovies} />
                </section>
            ) : null}
        </section>
    )
};
