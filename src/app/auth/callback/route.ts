import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { ensureProfile } from "@/lib/auth";
import { supabaseEnabled } from "@/lib/reviews";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const next = requestUrl.searchParams.get("next") ?? "/movies";

  if (!supabaseEnabled || !code) {
    return NextResponse.redirect(new URL(`${next}?auth=callback-error`, requestUrl.origin));
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.exchangeCodeForSession(code);

  if (error || !data.user) {
    return NextResponse.redirect(new URL(`${next}?auth=callback-error`, requestUrl.origin));
  }

  await ensureProfile(data.user);

  return NextResponse.redirect(new URL(`${next}?auth=signed-in`, requestUrl.origin));
}
