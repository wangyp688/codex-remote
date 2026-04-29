import type { User } from "@supabase/supabase-js";
import { Mail, LogOut, UserRound } from "lucide-react";
import { signInWithMagicLink, signOut } from "@/app/auth/actions";
import { supabaseEnabled } from "@/lib/reviews";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type AuthCardProps = {
  currentUser: User | null;
  redirectTo: string;
};

export function AuthCard({ currentUser, redirectTo }: AuthCardProps) {
  return (
    <Card className="bg-white/75">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {currentUser ? <UserRound className="size-5 text-primary" /> : <Mail className="size-5 text-primary" />}
          {currentUser ? "已登录" : "登录后即可发表评论"}
        </CardTitle>
        <CardDescription>
          {currentUser
            ? "你现在可以为这部电影发布评论，或者更新自己之前写过的评论。"
            : "使用 Supabase 的魔法链接登录，让每条评论都对应真实账号。"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {currentUser ? (
          <>
            <div className="rounded-[1.25rem] border bg-white p-4 text-sm leading-7 text-muted">
              当前登录账号：<span className="font-semibold text-foreground">{currentUser.email ?? currentUser.id}</span>
            </div>
            <form action={signOut}>
              <input type="hidden" name="redirectTo" value={redirectTo} />
              <button
                type="submit"
                className="inline-flex h-11 items-center gap-2 rounded-full border bg-white px-5 text-sm font-semibold text-foreground"
              >
                <LogOut className="size-4" />
                退出登录
              </button>
            </form>
          </>
        ) : (
          <>
            <form action={signInWithMagicLink} className="space-y-4">
              <input type="hidden" name="redirectTo" value={redirectTo} />
              <input
                type="email"
                name="email"
                placeholder="请输入你的邮箱"
                disabled={!supabaseEnabled}
                className="h-12 w-full rounded-full border border-white/60 bg-white px-5 text-sm outline-none placeholder:text-muted disabled:cursor-not-allowed disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={!supabaseEnabled}
                className="inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60"
              >
                发送登录链接
              </button>
            </form>
            {!supabaseEnabled ? (
              <div className="rounded-[1.25rem] border bg-accent/60 p-4 text-sm leading-7 text-muted">
                需要先配置 `NEXT_PUBLIC_SUPABASE_URL` 和 `NEXT_PUBLIC_SUPABASE_ANON_KEY` 才能启用登录。
              </div>
            ) : null}
          </>
        )}
      </CardContent>
    </Card>
  );
}
