import HeroSection from "@/components/HeroSection";
import MovieRow from "@/components/MovieRow";
import {
  getFeaturedMovie,
  getTrendingMovies,
  getNewReleases,
  getMoviesByGenre,
  movies,
} from "@/lib/movies";

export default function Home() {
  const featuredMovie = getFeaturedMovie();
  const trendingMovies = getTrendingMovies();
  const newReleases = getNewReleases();
  const actionMovies = getMoviesByGenre("Action");
  const dramaMovies = getMoviesByGenre("Drama");
  const scifiMovies = getMoviesByGenre("Sci-Fi");

  return (
    <main className="min-h-screen bg-black">
      {/* Hero Section */}
      <HeroSection movie={featuredMovie} />

      {/* Movie Rows */}
      <div className="relative z-10 -mt-8 pb-8">
        <MovieRow title="🔥 Trending Now" movies={trendingMovies} />
        <MovieRow title="✨ New Releases" movies={newReleases} />
        <MovieRow title="🎬 All Movies" movies={movies} />
        <MovieRow title="💥 Action & Adventure" movies={actionMovies} />
        <MovieRow title="🎭 Drama" movies={dramaMovies} />
        <MovieRow title="🚀 Sci-Fi" movies={scifiMovies} />
      </div>

      {/* Stats Banner */}
      <div className="bg-gradient-to-r from-red-900/20 via-black to-red-900/20 border-y border-red-900/20 py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "10,000+", label: "Movies & Shows" },
            { value: "4K", label: "Ultra HD Quality" },
            { value: "50+", label: "Genres" },
            { value: "24/7", label: "Streaming" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl md:text-4xl font-black text-red-500 mb-1">
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
