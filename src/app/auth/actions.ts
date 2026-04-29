"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { supabaseEnabled } from "@/lib/reviews";

function getSafeRedirectPath(value: FormDataEntryValue | null) {
  if (typeof value !== "string" || !value.startsWith("/")) {
    return "/movies";
  }

  return value;
}

export async function signInWithMagicLink(formData: FormData) {
  const redirectTo = getSafeRedirectPath(formData.get("redirectTo"));
  const email = formData.get("email");

  if (!supabaseEnabled) {
    redirect(`${redirectTo}?auth=missing-config`);
  }

  if (typeof email !== "string" || !email.trim()) {
    redirect(`${redirectTo}?auth=missing-email`);
  }

  const headerStore = await headers();
  const origin = headerStore.get("origin") ?? "http://localhost:3000";
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithOtp({
    email: email.trim(),
    options: {
      emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(redirectTo)}`,
    },
  });

  if (error) {
    redirect(`${redirectTo}?auth=login-error`);
  }

  redirect(`${redirectTo}?auth=check-email`);
}

export async function signOut(formData: FormData) {
  const redirectTo = getSafeRedirectPath(formData.get("redirectTo"));

  if (!supabaseEnabled) {
    redirect(redirectTo);
  }

  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect(`${redirectTo}?auth=signed-out`);
}
