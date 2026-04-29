import { z } from "zod";
import { mockMovieDetails } from "@/lib/mock-data";
import type {
  MovieCardItem,
  MovieDetail,
  TmdbMovie,
  TmdbMovieDetailResponse,
  TmdbMovieListResponse,
} from "@/types/movie";

const envSchema = z.object({
  TMDB_API_KEY: z.string().min(1).optional(),
  TMDB_BASE_URL: z.string().default("https://api.themoviedb.org/3"),
  TMDB_IMAGE_BASE_URL: z.string().default("https://image.tmdb.org/t/p/w500"),
});

const parsedEnv = envSchema.safeParse({
  TMDB_API_KEY: process.env.TMDB_API_KEY,
  TMDB_BASE_URL: process.env.TMDB_BASE_URL,
  TMDB_IMAGE_BASE_URL: process.env.TMDB_IMAGE_BASE_URL,
});

const fallbackBaseUrl = "https://api.themoviedb.org/3";
const fallbackImageBaseUrl = "https://image.tmdb.org/t/p/w500";

const genreMap: Record<number, string> = {
  12: "Adventure",
  14: "Fantasy",
  16: "Animation",
  18: "Drama",
  27: "Horror",
  28: "Action",
  35: "Comedy",
  53: "Thriller",
  80: "Crime",
  878: "Sci-Fi",
  9648: "Mystery",
  10749: "Romance",
};

function getBaseUrl() {
  if (!parsedEnv.success) {
    return fallbackBaseUrl;
  }

  return parsedEnv.data.TMDB_BASE_URL;
}

function getImageBaseUrl() {
  if (!parsedEnv.success) {
    return fallbackImageBaseUrl;
  }

  return parsedEnv.data.TMDB_IMAGE_BASE_URL;
}

function toImageUrl(path: string | null) {
  if (!path) {
    return null;
  }

  return `${getImageBaseUrl()}${path}`;
}

function fallbackGenres(genreIds?: number[]) {
  if (!genreIds?.length) {
    return ["Uncategorized"];
  }

  return genreIds.map((genreId) => genreMap[genreId]).filter(Boolean);
}

function mapTmdbMovie(movie: TmdbMovie): MovieCardItem {
  return {
    id: movie.id,
    title: movie.title,
    overview: movie.overview || "No overview available yet.",
    posterUrl: toImageUrl(movie.poster_path),
    backdropUrl: toImageUrl(movie.backdrop_path),
    rating: Number(movie.vote_average.toFixed(1)),
    releaseDate: movie.release_date,
    genres: fallbackGenres(movie.genre_ids),
  };
}

function mapTmdbDetail(movie: TmdbMovieDetailResponse): MovieDetail {
  return {
    id: movie.id,
    title: movie.title,
    overview: movie.overview || "No overview available yet.",
    posterUrl: toImageUrl(movie.poster_path),
    backdropUrl: toImageUrl(movie.backdrop_path),
    rating: Number(movie.vote_average.toFixed(1)),
    releaseDate: movie.release_date,
    genres: movie.genres.map((genre) => genre.name),
    runtime: movie.runtime,
    tagline: movie.tagline,
    status: movie.status,
  };
}

export const tmdbEnabled = Boolean(
  parsedEnv.success && parsedEnv.data.TMDB_API_KEY,
);

async function tmdbFetch<T>(path: string, searchParams?: URLSearchParams) {
  if (!tmdbEnabled || !parsedEnv.success || !parsedEnv.data.TMDB_API_KEY) {
    throw new Error("TMDB API key is missing. Please configure TMDB_API_KEY in .env.local.");
  }

  const url = new URL(`${getBaseUrl()}${path}`);
  url.searchParams.set("api_key", parsedEnv.data.TMDB_API_KEY);
  url.searchParams.set("language", "en-US");

  if (searchParams) {
    searchParams.forEach((value, key) => {
      url.searchParams.set(key, value);
    });
  }

  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
    },
    next: {
      revalidate: 3600,
    },
  });

  if (!response.ok) {
    throw new Error(`TMDB request failed with status ${response.status}`);
  }

  return (await response.json()) as T;
}

function searchMockMovies(query: string) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return mockMovieDetails;
  }

  return mockMovieDetails.filter((movie) => {
    const searchable = `${movie.title} ${movie.overview} ${movie.genres.join(" ")}`.toLowerCase();
    return searchable.includes(normalizedQuery);
  });
}

export async function getPopularMovies(page = 1) {
  const params = new URLSearchParams({
    page: String(page),
  });

  const response = await tmdbFetch<TmdbMovieListResponse>("/movie/popular", params);
  return response.results.map(mapTmdbMovie);
}

export async function searchMovies(query: string, page = 1) {
  const params = new URLSearchParams({
    query,
    page: String(page),
    include_adult: "false",
  });

  const response = await tmdbFetch<TmdbMovieListResponse>("/search/movie", params);
  return response.results.map(mapTmdbMovie);
}

export async function getMovieDetails(movieId: number) {
  const response = await tmdbFetch<TmdbMovieDetailResponse>(`/movie/${movieId}`);
  return mapTmdbDetail(response);
}

export async function getPopularMoviesSafe(page = 1) {
  try {
    if (tmdbEnabled) {
      return await getPopularMovies(page);
    }
  } catch {
    // Fall back to local data when TMDB is unavailable.
  }

  return mockMovieDetails.map((movie) => ({
    id: movie.id,
    title: movie.title,
    overview: movie.overview,
    posterUrl: movie.posterUrl,
    backdropUrl: movie.backdropUrl,
    rating: movie.rating,
    releaseDate: movie.releaseDate,
    genres: movie.genres,
  }));
}

export async function searchMoviesSafe(query: string, page = 1) {
  try {
    if (tmdbEnabled && query.trim()) {
      return await searchMovies(query, page);
    }
  } catch {
    // Fall back to local data when TMDB is unavailable.
  }

  return searchMockMovies(query).map((movie) => ({
    id: movie.id,
    title: movie.title,
    overview: movie.overview,
    posterUrl: movie.posterUrl,
    backdropUrl: movie.backdropUrl,
    rating: movie.rating,
    releaseDate: movie.releaseDate,
    genres: movie.genres,
  }));
}

export async function getMovieDetailsSafe(movieId: number) {
  try {
    if (tmdbEnabled) {
      return await getMovieDetails(movieId);
    }
  } catch {
    // Fall back to local data when TMDB is unavailable.
  }

  return mockMovieDetails.find((movie) => movie.id === movieId) ?? null;
}
