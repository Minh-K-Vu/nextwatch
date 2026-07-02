import Link from "next/link";
import type { Genre } from "@/types/movie";

type GenreFilterProps = {
  genres: Genre[];
  selectedGenreId: number;
};

export function GenreFilter({ genres, selectedGenreId }: GenreFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {genres.map((genre) => {
        const isSelected = genre.id === selectedGenreId;

        return (
          <Link
            key={genre.id}
            href={`/?genre=${genre.id}`}
            className={
              isSelected
                ? "rounded-full bg-white px-4 py-2 text-sm font-medium text-black"
                : "rounded-full bg-gray-800 px-4 py-2 text-sm text-gray-300 transition hover:bg-gray-700"
            }
          >
            {genre.name}
          </Link>
        );
      })}
    </div>
  );
}