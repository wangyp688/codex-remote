import { Database, Film, LayoutTemplate, Palette } from "lucide-react";
import type { FeaturedMovie, MovieDetail } from "@/types/movie";

export const featuredMovies: FeaturedMovie[] = [
  {
    id: 2046,
    title: "In the Mood for Love",
    overview: "A classic choice for a stylish detail page, elegant review layout, and strong visual mood.",
    genre: "Drama",
    rating: 8.7,
  },
  {
    id: 27205,
    title: "Inception",
    overview: "Great for a trending section and useful when testing long descriptions and multiple tags.",
    genre: "Sci-Fi",
    rating: 8.8,
  },
  {
    id: 496243,
    title: "Parasite",
    overview: "A good fit for later experiments with spoiler warnings, review ranking, and richer rating models.",
    genre: "Thriller",
    rating: 8.5,
  },
];

export const stackItems = [
  {
    name: "Next.js",
    tagline: "Handles pages, routing, server rendering, and small backend tasks.",
    description:
      "This is the main framework of the project. It lets you keep UI pages and lightweight server logic in one codebase.",
    keywords: ["SEO friendly", "full-stack", "App Router"],
    icon: LayoutTemplate,
  },
  {
    name: "Tailwind CSS + shadcn/ui",
    tagline: "Handles styling and reusable interface components.",
    description:
      "Tailwind keeps styling fast and direct, while shadcn/ui gives you a consistent way to build common components.",
    keywords: ["fast styling", "component reuse", "maintainable"],
    icon: Palette,
  },
  {
    name: "Supabase",
    tagline: "Handles database, auth, permissions, and storage.",
    description:
      "You will use it most when building reviews, favorites, and profile pages. It removes a lot of backend setup work.",
    keywords: ["PostgreSQL", "Auth", "Storage"],
    icon: Database,
  },
  {
    name: "TMDB API",
    tagline: "Handles movie metadata and search.",
    description:
      "It provides titles, posters, overviews, ratings, and search endpoints so you can focus on the review experience itself.",
    keywords: ["movie search", "posters", "detail data"],
    icon: Film,
  },
] as const;

export const roadmapSteps = [
  {
    title: "Connect TMDB and build the home, search, and detail pages first",
    description: "This is the fastest way to see visible progress and learn how the project structure fits together.",
  },
  {
    title: "Add Supabase auth and the reviews table next",
    description: "Start with simple sign in, then let users write reviews for each movie.",
  },
  {
    title: "Finish with favorites, likes, profiles, and admin tools",
    description: "Once the core flow works, community features become much easier to add without overwhelm.",
  },
] as const;

export const mockMovieDetails: MovieDetail[] = [
  {
    id: 2046,
    title: "In the Mood for Love",
    overview:
      "Two neighbors form a quiet bond after suspecting their spouses are having an affair. It is a great placeholder for romance, mood, and visually rich review pages.",
    posterUrl:
      "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=80",
    rating: 8.7,
    releaseDate: "2000-09-29",
    genres: ["Drama", "Romance"],
    runtime: 99,
    tagline: "Feel the silence between every frame.",
    status: "Released",
  },
  {
    id: 27205,
    title: "Inception",
    overview:
      "A dream thief takes on one last impossible mission. This one works nicely for testing search, trending rows, and high-volume review discussions.",
    posterUrl:
      "https://images.unsplash.com/photo-1513106580091-1d82408b8cd6?auto=format&fit=crop&w=800&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1518932945647-7a1c969f8be2?auto=format&fit=crop&w=1600&q=80",
    rating: 8.8,
    releaseDate: "2010-07-16",
    genres: ["Sci-Fi", "Action"],
    runtime: 148,
    tagline: "Your mind is the scene of the crime.",
    status: "Released",
  },
  {
    id: 496243,
    title: "Parasite",
    overview:
      "A poor family slowly enters the world of a wealthy household. It is especially useful for spoiler tags, layered commentary, and tone shifts in reviews.",
    posterUrl:
      "https://images.unsplash.com/photo-1518929458119-e5bf444c30f4?auto=format&fit=crop&w=800&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1600&q=80",
    rating: 8.5,
    releaseDate: "2019-05-30",
    genres: ["Thriller", "Drama"],
    runtime: 132,
    tagline: "Act like you own the place.",
    status: "Released",
  },
  {
    id: 157336,
    title: "Interstellar",
    overview:
      "A team travels beyond this galaxy to discover whether humanity has a future among the stars. Good for long-form reviews and emotional favorites.",
    posterUrl:
      "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=800&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?auto=format&fit=crop&w=1600&q=80",
    rating: 8.6,
    releaseDate: "2014-11-07",
    genres: ["Sci-Fi", "Adventure"],
    runtime: 169,
    tagline: "Mankind was born on Earth. It was never meant to die here.",
    status: "Released",
  },
  {
    id: 155,
    title: "The Dark Knight",
    overview:
      "Batman faces chaos in Gotham as the Joker escalates the city into moral collapse. Great for high-traffic comments and ranking experiments.",
    posterUrl:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1600&q=80",
    rating: 9.0,
    releaseDate: "2008-07-18",
    genres: ["Action", "Crime"],
    runtime: 152,
    tagline: "Welcome to a world without rules.",
    status: "Released",
  },
  {
    id: 13,
    title: "Forrest Gump",
    overview:
      "A gentle man witnesses and influences major events of American history. This one is useful when testing heartfelt copy and broad audience appeal.",
    posterUrl:
      "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?auto=format&fit=crop&w=800&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
    rating: 8.8,
    releaseDate: "1994-07-06",
    genres: ["Drama", "Comedy"],
    runtime: 142,
    tagline: "Life is like a box of chocolates.",
    status: "Released",
  },
];
