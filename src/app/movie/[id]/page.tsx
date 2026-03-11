import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getMovieById, movies } from "@/lib/movies";
import MovieCard from "@/components/MovieCard";

interface MoviePageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return movies.map((movie) => ({ id: movie.id }));
}

export async function generateMetadata({ params }: MoviePageProps) {
  const { id } = await params;
  const movie = getMovieById(id);
  if (!movie) return { title: "Movie Not Found" };
  return {
    title: `${movie.title} (${movie.year}) — Alway Movie Hub`,
    description: movie.description,
  };
}

export default async function MoviePage({ params }: MoviePageProps) {
  const { id } = await params;
  const movie = getMovieById(id);

  if (!movie) {
    notFound();
  }

  // Related movies (same genre, excluding current)
  const relatedMovies = movies
    .filter(
      (m) => m.id !== movie.id && m.genre.some((g) => movie.genre.includes(g))
    )
    .slice(0, 6);

  return (
    <main className="min-h-screen bg-black">
      {/* Backdrop */}
      <div className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden">
        <Image
          src={movie.backdrop}
          alt={movie.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />

        {/* Back button */}
        <div className="absolute top-20 left-4 sm:left-6 lg:left-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-gray-300 hover:text-white bg-black/40 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/10 hover:border-white/30 transition-all text-sm"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back
          </Link>
        </div>
      </div>

      {/* Movie Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
          <div className="flex-shrink-0">
            <div className="w-48 md:w-64 mx-auto md:mx-0">
              <div className="relative aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl shadow-black/80 ring-1 ring-white/10">
                <Image
                  src={movie.poster}
                  alt={movie.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 192px, 256px"
                />
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 pt-4 md:pt-16">
            {/* Title */}
            <h1 className="text-3xl md:text-5xl font-black text-white mb-3 leading-tight">
              {movie.title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <div className="flex items-center gap-1.5 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 px-3 py-1.5 rounded-full">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                <span className="font-bold text-sm">{movie.rating}/10</span>
              </div>
              <span className="text-gray-400 text-sm bg-white/5 px-3 py-1.5 rounded-full">
                {movie.year}
              </span>
              <span className="text-gray-400 text-sm bg-white/5 px-3 py-1.5 rounded-full">
                {movie.duration}
              </span>
              {movie.newRelease && (
                <span className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 px-3 py-1.5 rounded-full font-semibold">
                  New Release
                </span>
              )}
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 mb-6">
              {movie.genre.map((g) => (
                <Link
                  key={g}
                  href={`/browse?genre=${g}`}
                  className="text-sm text-gray-300 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full transition-colors border border-white/10 hover:border-white/30"
                >
                  {g}
                </Link>
              ))}
            </div>

            {/* Description */}
            <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8 max-w-2xl">
              {movie.description}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 mb-8">
              <button className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-3.5 rounded-xl transition-all duration-200 hover:scale-105 shadow-lg shadow-red-600/30">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Watch Now
              </button>
              <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-3.5 rounded-xl transition-all duration-200 border border-white/20 hover:border-white/40">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                My List
              </button>
              <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-3.5 rounded-xl transition-all duration-200 border border-white/20 hover:border-white/40">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                  />
                </svg>
                Share
              </button>
            </div>

            {/* Cast & Crew */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
              <div>
                <h3 className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-2">
                  Director
                </h3>
                <p className="text-white font-medium">{movie.director}</p>
              </div>
              <div>
                <h3 className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-2">
                  Cast
                </h3>
                <p className="text-white font-medium">{movie.cast.join(", ")}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Video Player Placeholder */}
        <div className="mt-12 mb-8">
          <h2 className="text-white text-2xl font-bold mb-4">Watch Trailer</h2>
          <div className="relative w-full aspect-video bg-gray-900 rounded-2xl overflow-hidden border border-white/10 flex items-center justify-center group cursor-pointer hover:border-red-500/30 transition-colors">
            <Image
              src={movie.backdrop}
              alt={`${movie.title} trailer`}
              fill
              className="object-cover opacity-40 group-hover:opacity-50 transition-opacity"
              sizes="100vw"
            />
            <div className="relative z-10 flex flex-col items-center gap-4">
              <div className="w-20 h-20 bg-red-600/80 hover:bg-red-600 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-red-500/50 transition-all group-hover:scale-110 shadow-2xl shadow-red-600/40">
                <svg
                  className="w-10 h-10 text-white ml-1"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <p className="text-white/70 text-sm font-medium">
                Click to play trailer
              </p>
            </div>
          </div>
        </div>

        {/* Related Movies */}
        {relatedMovies.length > 0 && (
          <div className="mt-12 pb-12">
            <h2 className="text-white text-2xl font-bold mb-6">
              You Might Also Like
            </h2>
            <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-4">
              {relatedMovies.map((m) => (
                <MovieCard key={m.id} movie={m} />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
