import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock3, Star } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { formatReleaseDate, formatRuntime } from "@/lib/format";
import { getMovieDetailsSafe } from "@/lib/tmdb";
import { getReviewsForMovie } from "@/lib/reviews";
import { ReviewComposerCard } from "@/components/review-composer-card";
import { ReviewList } from "@/components/review-list";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type MovieDetailPageProps = {
  params: Promise<{
    movieId: string;
  }>;
  searchParams: Promise<{
    auth?: string;
    review?: string;
  }>;
};

function getNotice(authStatus?: string, reviewStatus?: string) {
  if (authStatus === "check-email") {
    return "魔法登录链接已经发送，请打开邮箱完成登录。";
  }
  if (authStatus === "signed-in") {
    return "登录成功，现在可以发布评论了。";
  }
  if (authStatus === "signed-out") {
    return "你已成功退出登录。";
  }
  if (authStatus === "missing-config") {
    return "当前还没有配置 Supabase，所以暂时无法登录。";
  }
  if (authStatus === "missing-email") {
    return "请先输入邮箱地址，再发送登录链接。";
  }
  if (authStatus === "login-error" || authStatus === "callback-error") {
    return "登录流程没有完成，请检查 Supabase 登录配置和回调地址。";
  }
  if (reviewStatus === "saved") {
    return "评论已成功保存。";
  }
  if (reviewStatus === "signin-required") {
    return "发布评论前请先登录。";
  }
  if (reviewStatus === "invalid-input") {
    return "评论需要填写标题、评分，并且正文至少 20 个字符。";
  }
  if (reviewStatus === "save-error") {
    return "评论保存失败，请检查 Supabase 数据表和 RLS 权限策略。";
  }
  if (reviewStatus === "missing-config") {
    return "如果你希望把评论写入数据库，请先配置 Supabase。";
  }

  return null;
}

export default async function MovieDetailPage({
  params,
  searchParams,
}: MovieDetailPageProps) {
  const { movieId } = await params;
  const { auth, review } = await searchParams;
  const movie = await getMovieDetailsSafe(Number(movieId));
  const reviews = await getReviewsForMovie(Number(movieId));
  const currentUser = await getCurrentUser();

  if (!movie) {
    notFound();
  }

  const redirectTo = `/movies/${movie.id}`;
  const notice = getNotice(auth, review);

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 py-8 sm:px-10 lg:px-12">
      <Link href="/movies" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
        <ArrowLeft className="size-4" />
        返回电影列表
      </Link>

      {notice ? (
        <div className="mb-5 rounded-[1.5rem] border bg-white/75 px-5 py-4 text-sm leading-7 text-muted">
          {notice}
        </div>
      ) : null}

      <section className="glass-panel overflow-hidden rounded-[2rem] border">
        <div className="relative h-72 bg-[#1d1b19] sm:h-96">
          {movie.backdropUrl ? (
            <Image
              src={movie.backdropUrl}
              alt={movie.title}
              fill
              sizes="100vw"
              className="object-cover opacity-70"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1d1b19] via-[#1d1b19]/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 px-6 py-8 text-white sm:px-10">
            <p className="text-sm uppercase tracking-[0.28em] text-white/70">电影详情</p>
            <h1 className="display-title mt-3 text-4xl leading-tight sm:text-5xl">{movie.title}</h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-white/80 sm:text-base">{movie.tagline || movie.overview}</p>
          </div>
        </div>

        <div className="grid gap-6 px-6 py-8 sm:px-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="overflow-hidden border-white/50 bg-white/75">
            <div className="h-80 bg-accent">
              {movie.posterUrl ? (
                <Image
                  src={movie.posterUrl}
                  alt={movie.title}
                  width={800}
                  height={1200}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center p-8 text-center">
                  <p className="display-title text-3xl">{movie.title}</p>
                </div>
              )}
            </div>
          </Card>

          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {movie.genres.map((genre) => (
                <Badge key={genre} variant="secondary">
                  {genre}
                </Badge>
              ))}
            </div>

            <p className="text-base leading-8 text-muted">{movie.overview}</p>

            <div className="grid gap-4 sm:grid-cols-3">
              <Card className="bg-white/75">
                <CardHeader>
                  <CardDescription>平均评分</CardDescription>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Star className="size-5 text-primary" />
                    {movie.rating.toFixed(1)}
                  </CardTitle>
                </CardHeader>
              </Card>
              <Card className="bg-white/75">
                <CardHeader>
                  <CardDescription>上映日期</CardDescription>
                  <CardTitle className="text-xl">{formatReleaseDate(movie.releaseDate)}</CardTitle>
                </CardHeader>
              </Card>
              <Card className="bg-white/75">
                <CardHeader>
                  <CardDescription>片长</CardDescription>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Clock3 className="size-5 text-primary" />
                    {formatRuntime(movie.runtime)}
                  </CardTitle>
                </CardHeader>
              </Card>
            </div>

            <Card className="bg-white/75">
              <CardHeader>
                <CardTitle>评论系统状态</CardTitle>
                <CardDescription>
                  这个页面现在已经支持本地回退评论，并且随时可以切到 Supabase 真数据。
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm leading-7 text-muted">
                <p>
                  你在继续开发时，评论既可以先从本地示例数据读取，也可以在配置好 Supabase 后直接从数据库加载。
                </p>
                <p>
                  建议保留这些字段：`id`、`movie_id`、`user_id`、`rating`、`title`、`content`、`contains_spoiler`、`created_at`。
                </p>
                <p>影片状态：{movie.status}</p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid gap-6 border-t px-6 py-8 sm:px-10 lg:grid-cols-[0.85fr_1.15fr]">
          <ReviewComposerCard
            currentUser={currentUser}
            movieId={movie.id}
            redirectTo={redirectTo}
          />
          <div className="space-y-4">
            <div>
              <h2 className="display-title text-3xl">观众评论</h2>
              <p className="mt-2 text-sm leading-7 text-muted">
                这里现在可以先展示本地示例评论，等 Supabase 配好后就会显示真实用户评论。
              </p>
            </div>
            <ReviewList reviews={reviews} />
          </div>
        </div>
      </section>
    </main>
  );
}
