import { SearchX } from "lucide-react";
import { searchMoviesSafe, tmdbEnabled } from "@/lib/tmdb";
import { MovieCard } from "@/components/movie-card";
import { SearchForm } from "@/components/search-form";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type SearchPageProps = {
  searchParams: Promise<{
    query?: string;
  }>;
};

export const metadata = {
  title: "搜索电影 | Movie Review Lab",
  description: "搜索电影并进入详情页，后续可以继续接评分、评论和收藏功能。",
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { query = "" } = await searchParams;
  const movies = await searchMoviesSafe(query);

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 py-8 sm:px-10 lg:px-12">
      <section className="glass-panel rounded-[2rem] border px-6 py-8 sm:px-10">
        <div className="space-y-5">
          <Badge variant="outline" className="bg-white/60">
            {tmdbEnabled ? "正在搜索 TMDB" : "正在搜索本地示例数据"}
          </Badge>
          <div className="space-y-3">
            <h1 className="display-title text-4xl sm:text-5xl">搜索电影片库</h1>
            <p className="max-w-3xl text-base leading-8 text-muted sm:text-lg">
              这个页面已经具备真实产品页面的基本行为：读取查询参数、获取匹配电影、在没有结果时显示空状态。
            </p>
          </div>
          <SearchForm action="/search" defaultValue={query} />
        </div>
      </section>

      <section className="mt-8">
        {movies.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <Card className="glass-panel">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <SearchX className="size-5 text-primary" />
                暂时没有匹配结果
              </CardTitle>
              <CardDescription>
                可以试试更宽泛的关键词，比如 `科幻`、`爱情`、`悬疑`。
              </CardDescription>
            </CardHeader>
            <CardContent className="text-sm leading-7 text-muted">
              配置好 TMDB 之后，这里会搜索真实电影数据，而不只是本地示例内容。
            </CardContent>
          </Card>
        )}
      </section>
    </main>
  );
}
