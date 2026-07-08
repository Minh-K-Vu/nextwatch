import { NextRequest, NextResponse } from "next/server";
import { getMovieRecommendations } from "@/lib/tmdb";
import type { Movie } from "@/types/movie";

function getMovieIdsFromParam(value: string | null) {
  if (!value) {
    return [];
  }

  return value
    .split(",")
    .map((movieId) => Number(movieId))
    .filter((movieId) => !Number.isNaN(movieId) && movieId > 0);
}

function removeDuplicateRecommendations(
  recommendationGroups: Movie[][],
  excludedMovieIds: number[],
) {
  const seenMovieIds = new Set(excludedMovieIds);
  const recommendations: Movie[] = [];

  for (const group of recommendationGroups) {
    for (const movie of group) {
      if (seenMovieIds.has(movie.id)) {
        continue;
      }

      seenMovieIds.add(movie.id);
      recommendations.push(movie);
      if (recommendations.length >= 20) {
        return recommendations;
      }
    }
  }
  return recommendations;
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;

  const seedMovieIds = getMovieIdsFromParam(
    searchParams.get("seedMovieIds"),
  ).slice(0, 3);

  const excludedMovieIds = getMovieIdsFromParam(
    searchParams.get("excludedMovieIds"),
  );

  if (seedMovieIds.length === 0) {
    return NextResponse.json({ movies: [] });
  }

  const recommendationGroups = await Promise.all(
    seedMovieIds.map((movieId) => getMovieRecommendations(movieId)),
  );
  const movies = removeDuplicateRecommendations(recommendationGroups, excludedMovieIds);

  return NextResponse.json({ movies });
}
