import type { User } from "@supabase/supabase-js";
import { MessageSquarePlus } from "lucide-react";
import { submitReview } from "@/app/reviews/actions";
import { supabaseEnabled } from "@/lib/reviews";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type ReviewFormCardProps = {
  currentUser: User | null;
  movieId: number;
  redirectTo: string;
};

export function ReviewFormCard({
  currentUser,
  movieId,
  redirectTo,
}: ReviewFormCardProps) {
  const disabled = !supabaseEnabled || !currentUser;

  return (
    <Card className="bg-white/75">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquarePlus className="size-5 text-primary" />
          发布你的评论
        </CardTitle>
        <CardDescription>
          {currentUser
            ? "每部电影你可以提交一条评论，之后再次提交时会更新你自己的内容。"
            : "请先登录，登录后这个表单就会把评论直接写入 `reviews` 数据表。"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={submitReview} className="space-y-4">
          <input type="hidden" name="movieId" value={movieId} />
          <input type="hidden" name="redirectTo" value={redirectTo} />
          <div className="grid gap-4 sm:grid-cols-[1fr_120px]">
            <input
              type="text"
              name="title"
              maxLength={80}
              placeholder="评论标题"
              disabled={disabled}
              className="h-12 rounded-full border border-white/60 bg-white px-5 text-sm outline-none placeholder:text-muted disabled:cursor-not-allowed disabled:opacity-60"
            />
            <select
              name="rating"
              defaultValue="8"
              disabled={disabled}
              className="h-12 rounded-full border border-white/60 bg-white px-5 text-sm outline-none disabled:cursor-not-allowed disabled:opacity-60"
            >
              {Array.from({ length: 10 }, (_, index) => {
                const rating = index + 1;
                return (
                  <option key={rating} value={rating}>
                    {rating}/10
                  </option>
                );
              })}
            </select>
          </div>
          <textarea
            name="content"
            rows={6}
            minLength={20}
            maxLength={2000}
            placeholder="写下你喜欢什么、不喜欢什么，以及为什么值得别人来看。"
            disabled={disabled}
            className="w-full rounded-[1.5rem] border border-white/60 bg-white px-5 py-4 text-sm leading-7 outline-none placeholder:text-muted disabled:cursor-not-allowed disabled:opacity-60"
          />
          <label className="flex items-center gap-3 text-sm text-muted">
            <input
              type="checkbox"
              name="containsSpoiler"
              disabled={disabled}
              className="size-4 rounded border border-white/60"
            />
            这条评论包含剧透
          </label>
          <button
            type="submit"
            disabled={disabled}
            className="inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60"
          >
            保存评论
          </button>
        </form>
      </CardContent>
    </Card>
  );
}
