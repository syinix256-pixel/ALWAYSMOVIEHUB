import Link from "next/link";
import Image from "next/image";
import { Movie } from "@/lib/movies";

interface MovieCardProps {
  movie: Movie;
  size?: "sm" | "md" | "lg";
}

export default function MovieCard({ movie, size = "md" }: MovieCardProps) {
  const sizeClasses = {
    sm: "w-36 md:w-44",
    md: "w-44 md:w-52",
    lg: "w-52 md:w-64",
  };

  return (
    <Link href={`/movie/${movie.id}`} className={`${sizeClasses[size]} flex-shrink-0 group`}>
      <div className="relative overflow-hidden rounded-xl bg-gray-900 shadow-lg shadow-black/50 transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl group-hover:shadow-black/70 group-hover:z-10">
        {/* Poster */}
        <div className="relative aspect-[2/3]">
          <Image
            src={movie.poster}
            alt={movie.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 144px, 208px"
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

          {/* Play button on hover */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 hover:bg-white/30 transition-colors">
              <svg
                className="w-6 h-6 text-white ml-1"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>

          {/* Rating badge */}
          <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm text-yellow-400 text-xs font-bold px-2 py-1 rounded-lg flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            {movie.rating}
          </div>

          {/* New badge */}
          {movie.newRelease && (
            <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-lg">
              NEW
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-3">
          <h3 className="text-white font-semibold text-sm truncate group-hover:text-red-400 transition-colors">
            {movie.title}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-gray-400 text-xs">{movie.year}</span>
            <span className="text-gray-600 text-xs">•</span>
            <span className="text-gray-400 text-xs">{movie.duration}</span>
          </div>
          <div className="flex flex-wrap gap-1 mt-2">
            {movie.genre.slice(0, 2).map((g) => (
              <span
                key={g}
                className="text-xs text-gray-400 bg-white/5 px-2 py-0.5 rounded-full"
              >
                {g}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
