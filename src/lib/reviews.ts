import { mockReviews } from "@/lib/reviews.mock";
import { createClient } from "@/lib/supabase/server";
import type { Review } from "@/types/review";

export const supabaseEnabled = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

function mapMockReviews(movieId: number) {
  return mockReviews
    .filter((review) => review.movieId === movieId)
    .sort((left, right) => {
      return new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime();
    });
}

function mapSupabaseReviewRow(row: {
  id: string;
  movie_id: number;
  user_id: string;
  title: string;
  content: string;
  rating: number;
  contains_spoiler: boolean;
  created_at: string;
  profiles:
    | {
        username: string;
        avatar_url: string | null;
      }
    | {
        username: string;
        avatar_url: string | null;
      }[]
    | null;
}): Review {
  const profile = Array.isArray(row.profiles) ? row.profiles[0] : row.profiles;

  return {
    id: row.id,
    movieId: row.movie_id,
    userId: row.user_id,
    userName: profile?.username ?? "Movie fan",
    userAvatarUrl: profile?.avatar_url ?? null,
    title: row.title,
    content: row.content,
    rating: row.rating,
    containsSpoiler: row.contains_spoiler,
    createdAt: row.created_at,
  };
}

export async function getReviewsForMovie(movieId: number) {
  if (!supabaseEnabled) {
    return mapMockReviews(movieId);
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("reviews")
      .select("id, movie_id, user_id, title, content, rating, contains_spoiler, created_at, profiles(username, avatar_url)")
      .eq("movie_id", movieId)
      .order("created_at", { ascending: false });

    if (error || !data) {
      return mapMockReviews(movieId);
    }

    return data.map((row) =>
      mapSupabaseReviewRow(
        row as {
          id: string;
          movie_id: number;
          user_id: string;
          title: string;
          content: string;
          rating: number;
          contains_spoiler: boolean;
          created_at: string;
          profiles:
            | {
                username: string;
                avatar_url: string | null;
              }
            | {
                username: string;
                avatar_url: string | null;
              }[]
            | null;
        },
      ),
    );
  } catch {
    return mapMockReviews(movieId);
  }
}
