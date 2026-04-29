export type FeaturedMovie = {
  id: number;
  title: string;
  overview: string;
  genre: string;
  rating: number;
};

export type MovieCardItem = {
  id: number;
  title: string;
  overview: string;
  posterUrl: string | null;
  backdropUrl: string | null;
  rating: number;
  releaseDate: string;
  genres: string[];
};

export type MovieDetail = MovieCardItem & {
  runtime: number | null;
  tagline: string;
  status: string;
};

export type TmdbMovie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date: string;
  genre_ids?: number[];
};

export type TmdbMovieListResponse = {
  page: number;
  results: TmdbMovie[];
  total_pages: number;
  total_results: number;
};

export type TmdbMovieDetailResponse = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date: string;
  runtime: number | null;
  tagline: string;
  status: string;
  genres: Array<{
    id: number;
    name: string;
  }>;
};
