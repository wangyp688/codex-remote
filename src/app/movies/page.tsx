import Link from "next/link";
import { Film, Sparkles } from "lucide-react";
import { getPopularMoviesSafe, tmdbEnabled } from "@/lib/tmdb";
import { MovieCard } from "@/components/movie-card";
import { SearchForm } from "@/components/search-form";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = {
  title: "电影列表 | Movie Review Lab",
  description: "浏览热门电影和推荐电影，作为电影评论网站的第一版列表页。",
};

export default async function MoviesPage() {
  const movies = await getPopularMoviesSafe();

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 py-8 sm:px-10 lg:px-12">
      <section className="glass-panel rounded-[2rem] border px-6 py-8 sm:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <Badge variant="outline" className="bg-white/60">
              {tmdbEnabled ? "TMDB 实时模式" : "本地示例模式"}
            </Badge>
            <h1 className="display-title text-4xl leading-tight sm:text-5xl">
              先把电影列表做好，再把它慢慢长成真正的评论社区。
            </h1>
            <p className="text-base leading-8 text-muted sm:text-lg">
              这是你第一个真正有产品感的页面。现在它已经能用本地示例数据运行，
              配好 TMDB API Key 之后就能展示真实热门电影。
            </p>
          </div>
          <div className="w-full max-w-xl">
            <SearchForm action="/search" />
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="glass-panel">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Film className="size-5 text-primary" />
              当前热门
            </CardTitle>
            <CardDescription>
              点击任意电影卡片，就可以打开详情页并查看已经接好的评论区域。
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </CardContent>
        </Card>

        <Card className="glass-panel">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Sparkles className="size-5 text-primary" />
              接下来最值得做的功能
            </CardTitle>
            <CardDescription>当浏览流程已经跑通后，最值得继续做的是这几件事。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-7 text-muted">
            <div className="rounded-[1.35rem] border bg-white/70 p-4">
              在电影详情页下方继续完善评论表单，加入评分、剧透开关和评论输入框。
            </div>
            <div className="rounded-[1.35rem] border bg-white/70 p-4">
              在 Supabase 里建立 `reviews` 表，让详情页显示真实用户评论。
            </div>
            <div className="rounded-[1.35rem] border bg-white/70 p-4">
              接上登录体系，让用户可以收藏电影并拥有自己的个人主页。
            </div>
            <Link href="/search" className="inline-flex text-sm font-semibold text-primary">
              打开搜索页
            </Link>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
