import Link from "next/link";
import { ArrowRight, BookOpen, Database, Film, MessageSquare, ShieldCheck, Star } from "lucide-react";
import { siteConfig } from "@/config/site";
import { featuredMovies, roadmapSteps, stackItems } from "@/lib/mock-data";
import { tmdbEnabled } from "@/lib/tmdb";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 py-8 sm:px-10 lg:px-12">
      <section className="glass-panel relative overflow-hidden rounded-[2rem] border px-6 py-8 shadow-[0_20px_60px_rgba(78,52,26,0.10)] sm:px-10 sm:py-12">
        <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-12 left-12 h-36 w-36 rounded-full bg-secondary/10 blur-3xl" />
        <div className="relative flex flex-col gap-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-muted">
                {siteConfig.brand}
              </p>
              <h1 className="display-title mt-3 max-w-3xl text-4xl leading-tight font-semibold sm:text-5xl lg:text-6xl">
                做一个有审美、有观点，也能持续成长的电影评论社区。
              </h1>
            </div>
            <Badge variant="outline" className="bg-white/60">
              {tmdbEnabled ? "TMDB 已配置" : "等待配置 TMDB API"}
            </Badge>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.25fr_0.85fr]">
            <div className="space-y-6">
              <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg">
                这个起步项目已经把电影评论网站最关键的方向搭好了：
                用 Next.js 做页面和服务端逻辑，用 Supabase 管理用户和评论，
                用 TMDB 提供电影资料，再用 shadcn/ui 保持界面组件清晰可维护。
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/movies" className={buttonVariants({ size: "lg" })}>
                  浏览电影
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/search"
                  className={buttonVariants({ size: "lg", variant: "secondary" })}
                >
                  搜索片库
                </Link>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Film className="size-4 text-primary" />
                      电影资料库
                    </CardTitle>
                    <CardDescription>电影列表、搜索和详情页都可以直接从 TMDB 起步。</CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <MessageSquare className="size-4 text-primary" />
                      评论系统
                    </CardTitle>
                    <CardDescription>用户评论、点赞、剧透标记和排序规则都能继续扩展。</CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <ShieldCheck className="size-4 text-primary" />
                      用户体系
                    </CardTitle>
                    <CardDescription>Supabase 负责登录、权限和存储这些基础能力。</CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>

            <Card className="border-none bg-[#1d1b19] text-white shadow-[0_18px_50px_rgba(16,14,12,0.26)]">
              <CardHeader>
                <CardTitle className="display-title text-2xl">这个起步项目已经具备的能力</CardTitle>
                <CardDescription className="text-white/70">
                  一个足够清晰、适合新手继续往下加功能的基础框架。
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-white/70">当前目标</p>
                  <p className="mt-2 text-lg font-semibold">先做出一个能浏览、能搜索、能评论的 MVP。</p>
                </div>
                <div className="space-y-3">
                  {siteConfig.launchGoals.map((goal) => (
                    <div key={goal} className="flex items-center gap-3 rounded-xl border border-white/10 px-4 py-3">
                      <Star className="size-4 text-[#f7b267]" />
                      <span className="text-sm text-white/88">{goal}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="stack" className="mt-10 grid gap-5 lg:grid-cols-2">
        {stackItems.map((item) => (
          <Card key={item.name} className="glass-panel">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-xl">
                <item.icon className="size-5 text-primary" />
                {item.name}
              </CardTitle>
              <CardDescription>{item.tagline}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm leading-7 text-muted">{item.description}</p>
              <div className="flex flex-wrap gap-2">
                {item.keywords.map((keyword) => (
                  <Badge key={keyword} variant="secondary">
                    {keyword}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="mt-10 grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="glass-panel">
          <CardHeader>
            <CardTitle className="display-title text-3xl">示例内容区</CardTitle>
            <CardDescription>
              这里暂时使用静态电影卡片，配置好 TMDB 之后就可以切换成真实数据。
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {featuredMovies.map((movie) => (
              <article
                key={movie.id}
                className="rounded-[1.5rem] border bg-white/75 p-5 shadow-[0_12px_30px_rgba(102,80,55,0.08)]"
              >
                <div className="rounded-[1.2rem] bg-accent px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.26em] text-muted">精选推荐</p>
                  <h3 className="display-title mt-3 text-2xl">{movie.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-7 text-muted">{movie.overview}</p>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">{movie.genre}</span>
                  <span className="font-semibold text-secondary">{movie.rating.toFixed(1)} / 10</span>
                </div>
              </article>
            ))}
          </CardContent>
        </Card>

        <Card id="roadmap" className="glass-panel">
          <CardHeader>
            <CardTitle className="display-title text-3xl">最适合新手的开发顺序</CardTitle>
            <CardDescription>先把流程跑通，再把界面打磨好，最后再加复杂功能。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {roadmapSteps.map((step, index) => (
              <div key={step.title} className="flex gap-4 rounded-[1.35rem] border bg-white/70 p-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground">
                  {index + 1}
                </div>
                <div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm leading-7 text-muted">{step.description}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="mt-10 grid gap-5 md:grid-cols-3">
        <Card className="glass-panel">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Database className="size-5 text-primary" />
              Supabase
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-7 text-muted">
            你可以把它理解成“数据库 + 登录 + 文件存储”的组合包，能帮个人开发者省掉很多后端基础工作。
          </CardContent>
        </Card>
        <Card className="glass-panel">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Film className="size-5 text-primary" />
              TMDB API
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-7 text-muted">
            它直接提供电影标题、海报、简介、评分和搜索结果，你不用自己维护庞大的电影资料库。
          </CardContent>
        </Card>
        <Card className="glass-panel">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <BookOpen className="size-5 text-primary" />
              shadcn/ui
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-7 text-muted">
            它不是那种很重的 UI 框架，而是一套很适合 Next.js 的组件模式，后面继续扩展会很顺手。
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
