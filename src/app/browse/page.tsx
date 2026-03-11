"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import MovieCard from "@/components/MovieCard";
import { movies, genres, searchMovies, getMoviesByGenre } from "@/lib/movies";

function BrowseContent() {
  const searchParams = useSearchParams();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState(searchParams.get("genre") || "");
  const [sortBy, setSortBy] = useState<"rating" | "year" | "title">("rating");

  const filteredMovies = useMemo(() => {
    let result = movies;

    if (searchQuery.trim()) {
      result = searchMovies(searchQuery);
    } else if (selectedGenre) {
      result = getMoviesByGenre(selectedGenre);
    }

    return [...result].sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "year") return b.year - a.year;
      return a.title.localeCompare(b.title);
    });
  }, [searchQuery, selectedGenre, sortBy]);

  return (
    <main className="min-h-screen bg-black pt-20">
      {/* Header */}
      <div className="bg-gradient-to-b from-gray-900/50 to-transparent py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-2">
            {selectedGenre ? `${selectedGenre} Movies` : "Browse All Movies"}
          </h1>
          <p className="text-gray-400">
            {filteredMovies.length} title{filteredMovies.length !== 1 ? "s" : ""} found
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Search & Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search movies, directors, actors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-500 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-red-500/50 focus:bg-white/10 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "rating" | "year" | "title")}
            className="bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/50 transition-all cursor-pointer md:w-48"
          >
            <option value="rating" className="bg-gray-900">Sort by Rating</option>
            <option value="year" className="bg-gray-900">Sort by Year</option>
            <option value="title" className="bg-gray-900">Sort by Title</option>
          </select>
        </div>

        {/* Genre Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setSelectedGenre("")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              !selectedGenre
                ? "bg-red-600 text-white shadow-lg shadow-red-600/30"
                : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10"
            }`}
          >
            All
          </button>
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre === selectedGenre ? "" : genre)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedGenre === genre
                  ? "bg-red-600 text-white shadow-lg shadow-red-600/30"
                  : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10"
              }`}
            >
              {genre}
            </button>
          ))}
        </div>

        {/* Results */}
        {filteredMovies.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
              <svg
                className="w-8 h-8 text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <h3 className="text-white text-xl font-bold mb-2">No movies found</h3>
            <p className="text-gray-500">
              Try adjusting your search or filter criteria
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {filteredMovies.map((movie) => (
              <div key={movie.id} className="flex justify-center">
                <MovieCard movie={movie} size="sm" />
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default function BrowsePage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-black pt-20 flex items-center justify-center">
        <div className="text-gray-400">Loading...</div>
      </main>
    }>
      <BrowseContent />
    </Suspense>
  );
}
