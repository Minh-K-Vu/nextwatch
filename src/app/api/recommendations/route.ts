import { NextRequest, NextResponse } from "next/server";
import { getMovieRecommendations } from "@/lib/tmdb";
import type { Movie } from "@/types/movie";

function getMovieIdsFromRequest(request: NextRequest) {
    const movieIdsParam = request.nextUrl.searchParams.get("movieIds");

    if (!movieIdsParam) {
        return [];
    }
    
    return movieIdsParam
    .split(",")
    .map((movieId) => Number(movieId))
    .filter((movieId) => !Number.isNaN(movieId) && movieId > 0)
    .slice(0, 3);
}

function removeDuplicateRecommendations(
    recommendationGroups: Movie[][],
    originalMovieIds: number[]
) {
    const seenMovieIds = new Set(originalMovieIds);
    const recommendations: Movie[] = [];

    for (const group of recommendationGroups) {
        for (const movie of group){
            if (seenMovieIds.has(movie.id)) {
                continue;
            }

            seenMovieIds.add(movie.id);
            recommendations.push(movie);
            if (recommendations.length >= 6) {
                return recommendations;
            }
        }
    }
    return recommendations;
}

export async function GET(request: NextRequest) {
    const movieIds = getMovieIdsFromRequest(request);

    if (movieIds.length === 0) {
        return NextResponse.json({ movies: [] });
    }

    const recommendationGroups = await Promise.all(
        movieIds.map((movieId) => getMovieRecommendations(movieId))
    );
    const movies = removeDuplicateRecommendations(recommendationGroups, movieIds);

    return NextResponse.json({ movies });
        
}