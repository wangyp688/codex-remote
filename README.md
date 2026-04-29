## Movie Review Lab

A starter project for a solo developer building a movie review website with:

- `Next.js`
- `Tailwind CSS`
- `shadcn/ui`
- `Supabase`
- `TMDB API`

## What is already built

- Landing page
- Movie browse page
- Search page
- Movie detail page
- TMDB service layer with safe fallback to local mock data
- Supabase client setup
- Magic-link sign in flow with Supabase
- Review section with local fallback reviews
- Real review submit action for authenticated users
- Supabase SQL schema for `profiles` and `reviews`

## Project structure

```text
src/
  app/                  routes and pages
  components/           reusable UI and page components
  config/               site config
  lib/                  TMDB, Supabase, formatters, review helpers
  types/                TypeScript types

supabase/
  schema.sql            starter schema and RLS policies
```

## Environment setup

Copy `.env.example` to `.env.local`:

```powershell
Copy-Item .env.example .env.local
```

Then fill in:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
TMDB_API_KEY=
TMDB_BASE_URL=https://api.themoviedb.org/3
TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p/w500
```

## Local development

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Open:

- `http://localhost:3000/`
- `http://localhost:3000/movies`
- `http://localhost:3000/search`

## Supabase schema

Use [supabase/schema.sql](/C:/Users/wangyp/Desktop/movie review/supabase/schema.sql) to create:

- `profiles`
- `reviews`
- indexes
- Row Level Security policies

## Suggested next steps

1. Add Supabase auth
2. Configure Supabase email auth redirect URLs
3. Add favorites and user profiles
4. Add edit and delete actions for reviews
5. Localize UI copy to Chinese once you are ready to standardize encoding and content
