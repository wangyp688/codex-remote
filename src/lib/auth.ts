import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { supabaseEnabled } from "@/lib/reviews";

function buildUsername(user: User) {
  const fromMetadata =
    typeof user.user_metadata?.user_name === "string"
      ? user.user_metadata.user_name
      : typeof user.user_metadata?.full_name === "string"
        ? user.user_metadata.full_name
        : typeof user.email === "string"
          ? user.email.split("@")[0]
          : `movie-fan-${user.id.slice(0, 8)}`;

  return fromMetadata.replace(/\s+/g, "-").toLowerCase().slice(0, 30);
}

export async function getCurrentUser() {
  if (!supabaseEnabled) {
    return null;
  }

  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    return data.user ?? null;
  } catch {
    return null;
  }
}

export async function ensureProfile(user: User) {
  if (!supabaseEnabled) {
    return;
  }

  const supabase = await createClient();

  await supabase.from("profiles").upsert(
    {
      id: user.id,
      username: buildUsername(user),
      avatar_url:
        typeof user.user_metadata?.avatar_url === "string"
          ? user.user_metadata.avatar_url
          : null,
      bio: null,
    },
    {
      onConflict: "id",
      ignoreDuplicates: false,
    },
  );
}
