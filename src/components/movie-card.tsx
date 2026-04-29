import Image from "next/image";
import Link from "next/link";
import type { MovieCardItem } from "@/types/movie";
import { formatReleaseDate } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

type MovieCardProps = {
  movie: MovieCardItem;
};

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <Link href={`/movies/${movie.id}`} className="group block h-full">
      <Card className="glass-panel h-full overflow-hidden border-white/50">
        <div className="relative h-64 overflow-hidden bg-accent">
          {movie.posterUrl ? (
            <Image
              src={movie.posterUrl}
              alt={movie.title}
              fill
              sizes="(min-width: 1280px) 20rem, (min-width: 768px) 33vw, 100vw"
              className="object-cover transition duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-accent to-secondary/20 px-8 text-center">
              <p className="display-title text-2xl">{movie.title}</p>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/75 to-transparent px-4 py-4 text-white">
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
              {movie.genres[0] ?? "电影"}
            </span>
            <span className="text-sm font-semibold">{movie.rating.toFixed(1)} / 10</span>
          </div>
        </div>
        <CardContent className="space-y-3 pt-5">
          <div className="space-y-2">
            <h3 className="display-title text-2xl leading-tight">{movie.title}</h3>
            <p className="text-sm text-muted">{formatReleaseDate(movie.releaseDate)}</p>
          </div>
          <p className="line-clamp-4 text-sm leading-7 text-muted">{movie.overview}</p>
          <div className="flex flex-wrap gap-2">
            {movie.genres.map((genre) => (
              <Badge key={genre} variant="secondary">
                {genre}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
