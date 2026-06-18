import Link from "next/link"
import type { Movie } from "@/types/movie";

type MovieCardProps = {
  movie: Movie;
};

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <Link href={`/movies/${movie.id}`} className="block">
    <article className="overflow-hidden rounded-xl border border-gray-800 bg-gray-950 transition hover:-translate-y-1 hover:border-gray-600">
      <div className="flex aspect-[2/3] items-center justify-center bg-gray-900">
        <span className="px-4 text-center text-2xl font-bold text-gray-600">
          {movie.title}
        </span>
      </div>
      <div className="space-y-3 p-4">
        <div>
          <h3 className="line-clamp-1 text-lg font-semibold">{movie.title}</h3>
          <p className="mt-1 text-sm text-gray-400">
            {movie.releaseDate} • ⭐ {movie.voteAverage.toFixed(1)}
          </p>
        </div>
        <div>
          <p className="line-clamp-3 text-sm text-gray-300">{movie.overview}</p>
          <div className="flex flex-wrap gap-2">
            {movie.genres.map((genre) => (
              <span
                key={genre}
                className="rounded-full bg-gray-800 px-3 py-1 text-xs text-gray-300"
              >
                {genre}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
    </Link>
  );
}
