import Link from "next/link";
import Image from "next/image";
import type { Movie } from "@/types/movie";
import { getTmdbImageUrl } from "@/lib/images";

type MovieCardProps = {
  movie: Movie;
};

export function MovieCard({ movie }: MovieCardProps) {
  const posterUrl = getTmdbImageUrl(movie.posterPath);
  return (
    <Link href={`/movies/${movie.id}`} className="block">
    <article className="overflow-hidden rounded-xl border border-gray-800 bg-gray-950 transition hover:-translate-y-1 hover:border-gray-600">
      <div className="relative flex aspect-[2/3] items-center justify-center bg-gray-900">
        {posterUrl ? (
          <Image
            src={posterUrl}
            alt={`${movie.title} poster`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : (
          <span className="px-4 text-center text-2xl font-bold text-gray-600">
          {movie.title}
        </span>
        )}
      </div>
      <div className="space-y-3 p-4">
        <div>
          <h3 className="line-clamp-1 text-lg font-semibold">{movie.title}</h3>
          <p className="mt-1 text-sm text-gray-400">
            {movie.releaseDate} • ⭐ {movie.voteAverage.toFixed(1)}
          </p>
        </div>
          <p className="line-clamp-3 text-sm text-gray-300">{movie.overview}</p>
      </div>
    </article>
    </Link>
  );
}
