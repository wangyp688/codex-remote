import { EyeOff, Star } from "lucide-react";
import { formatReleaseDate } from "@/lib/format";
import type { Review } from "@/types/review";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type ReviewListProps = {
  reviews: Review[];
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function ReviewList({ reviews }: ReviewListProps) {
  if (!reviews.length) {
    return (
      <Card className="bg-white/75">
        <CardHeader>
          <CardTitle>暂时还没有评论</CardTitle>
          <CardDescription>
            接好 Supabase 登录和评论写入后，这里就会显示这部电影的真实用户评论。
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <Card key={review.id} className="bg-white/75">
          <CardHeader className="gap-3">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground">
                  {getInitials(review.userName)}
                </div>
                <div>
                  <CardTitle className="text-lg">{review.title}</CardTitle>
                  <CardDescription>
                    {review.userName} · {formatReleaseDate(review.createdAt)}
                  </CardDescription>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                <Star className="size-4 fill-current" />
                {review.rating}/10
              </div>
            </div>
            {review.containsSpoiler ? (
              <Badge variant="outline" className="w-fit">
                <EyeOff className="mr-1 size-3" />
                剧透预警
              </Badge>
            ) : null}
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-7 text-muted">{review.content}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
