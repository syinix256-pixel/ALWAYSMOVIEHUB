import { Movie } from "@/lib/movies";
import MovieCard from "./MovieCard";

interface MovieRowProps {
  title: string;
  movies: Movie[];
  size?: "sm" | "md" | "lg";
}

export default function MovieRow({ title, movies, size = "md" }: MovieRowProps) {
  if (movies.length === 0) return null;

  return (
    <section className="py-6">
      <h2 className="text-white text-xl md:text-2xl font-bold mb-4 px-4 sm:px-6 lg:px-8">
        {title}
      </h2>
      <div className="relative">
        <div className="flex gap-4 overflow-x-auto scrollbar-hide px-4 sm:px-6 lg:px-8 pb-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} size={size} />
          ))}
        </div>
      </div>
    </section>
  );
}
