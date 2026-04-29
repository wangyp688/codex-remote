"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { ensureProfile } from "@/lib/auth";
import { supabaseEnabled } from "@/lib/reviews";
import { createClient } from "@/lib/supabase/server";

const reviewSchema = z.object({
  movieId: z.coerce.number().int().positive(),
  title: z.string().trim().min(3).max(80),
  content: z.string().trim().min(20).max(2000),
  rating: z.coerce.number().int().min(1).max(10),
  containsSpoiler: z.boolean(),
  redirectTo: z.string().startsWith("/"),
});

export async function submitReview(formData: FormData) {
  const payload = reviewSchema.safeParse({
    movieId: formData.get("movieId"),
    title: formData.get("title"),
    content: formData.get("content"),
    rating: formData.get("rating"),
    containsSpoiler: formData.get("containsSpoiler") === "on",
    redirectTo: formData.get("redirectTo"),
  });

  const redirectTo =
    typeof formData.get("redirectTo") === "string" && String(formData.get("redirectTo")).startsWith("/")
      ? String(formData.get("redirectTo"))
      : "/movies";

  if (!supabaseEnabled) {
    redirect(`${redirectTo}?review=missing-config`);
  }

  if (!payload.success) {
    redirect(`${redirectTo}?review=invalid-input`);
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`${redirectTo}?review=signin-required`);
  }

  await ensureProfile(user);

  const { error } = await supabase.from("reviews").upsert(
    {
      movie_id: payload.data.movieId,
      user_id: user.id,
      title: payload.data.title,
      content: payload.data.content,
      rating: payload.data.rating,
      contains_spoiler: payload.data.containsSpoiler,
    },
    {
      onConflict: "movie_id,user_id",
      ignoreDuplicates: false,
    },
  );

  if (error) {
    redirect(`${redirectTo}?review=save-error`);
  }

  revalidatePath(redirectTo);
  redirect(`${redirectTo}?review=saved`);
}
