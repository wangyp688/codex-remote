import type { User } from "@supabase/supabase-js";
import { ShieldCheck } from "lucide-react";
import { AuthCard } from "@/components/auth-card";
import { ReviewFormCard } from "@/components/review-form-card";
import { supabaseEnabled } from "@/lib/reviews";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type ReviewComposerCardProps = {
  currentUser: User | null;
  movieId: number;
  redirectTo: string;
};

export function ReviewComposerCard({
  currentUser,
  movieId,
  redirectTo,
}: ReviewComposerCardProps) {
  return (
    <div className="space-y-4">
      <AuthCard currentUser={currentUser} redirectTo={redirectTo} />
      <ReviewFormCard
        currentUser={currentUser}
        movieId={movieId}
        redirectTo={redirectTo}
      />
      <Card className="bg-white/75">
        <CardHeader>
          <CardTitle>评论权限说明</CardTitle>
          <CardDescription>
            数据库权限已经按“评论归属账号”这个方向来设计。
          </CardDescription>
        </CardHeader>
        <CardContent className="flex items-center gap-2 text-sm leading-7 text-muted">
          <ShieldCheck className="size-4 shrink-0 text-primary" />
          Row Level Security 应该允许所有人读取评论，只允许评论作者自己写入、修改和删除。
        </CardContent>
      </Card>
      {!supabaseEnabled ? (
        <Card className="bg-white/75">
          <CardHeader>
            <CardTitle>当前模式</CardTitle>
            <CardDescription>
              当前还没有配置 Supabase，所以页面会先使用本地示例评论作为安全回退。
            </CardDescription>
          </CardHeader>
        </Card>
      ) : null}
    </div>
  );
}
