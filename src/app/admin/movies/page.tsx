"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import AdminGuard from "@/components/admin/AdminGuard";
import { Movie, genres } from "@/lib/movies";
import { getAdminMovies, addMovie, updateMovie, deleteMovie } from "@/lib/admin-store";
import Image from "next/image";

const emptyMovie: Omit<Movie, "id"> = {
  title: "",
  year: new Date().getFullYear(),
  rating: 7.0,
  duration: "2h 00m",
  genre: [],
  description: "",
  director: "",
  cast: [],
  poster: "",
  backdrop: "",
  featured: false,
  trending: false,
  newRelease: false,
};

function MovieForm({
  initial,
  onSave,
  onCancel,
}: {
  initial: Movie | null;
  onSave: (movie: Movie) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<Omit<Movie, "id">>(
    initial ? { ...initial } : { ...emptyMovie }
  );
  const [castInput, setCastInput] = useState(initial ? initial.cast.join(", ") : "");

  const handleGenreToggle = (g: string) => {
    setForm((prev) => ({
      ...prev,
      genre: prev.genre.includes(g)
        ? prev.genre.filter((x) => x !== g)
        : [...prev.genre, g],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const movie: Movie = {
      ...form,
      id: initial?.id ?? Date.now().toString(),
      cast: castInput.split(",").map((s) => s.trim()).filter(Boolean),
    };
    onSave(movie);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="md:col-span-2">
          <label className="block text-gray-400 text-sm font-medium mb-2">Movie Title *</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g. Cosmic Odyssey"
            className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-600 rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/50 transition-all"
          />
        </div>

        <div>
          <label className="block text-gray-400 text-sm font-medium mb-2">Year *</label>
          <input
            type="number"
            required
            min={1900}
            max={2030}
            value={form.year}
            onChange={(e) => setForm({ ...form, year: Number(e.target.value) })}
            className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/50 transition-all"
          />
        </div>

        <div>
          <label className="block text-gray-400 text-sm font-medium mb-2">Rating (0–10) *</label>
          <input
            type="number"
            required
            min={0}
            max={10}
            step={0.1}
            value={form.rating}
            onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
            className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/50 transition-all"
          />
        </div>

        <div>
          <label className="block text-gray-400 text-sm font-medium mb-2">Duration *</label>
          <input
            type="text"
            required
            value={form.duration}
            onChange={(e) => setForm({ ...form, duration: e.target.value })}
            placeholder="e.g. 2h 15m"
            className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-600 rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/50 transition-all"
          />
        </div>

        <div>
          <label className="block text-gray-400 text-sm font-medium mb-2">Director *</label>
          <input
            type="text"
            required
            value={form.director}
            onChange={(e) => setForm({ ...form, director: e.target.value })}
            placeholder="e.g. Christopher Nolan"
            className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-600 rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/50 transition-all"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-gray-400 text-sm font-medium mb-2">Cast (comma-separated)</label>
          <input
            type="text"
            value={castInput}
            onChange={(e) => setCastInput(e.target.value)}
            placeholder="e.g. Tom Hanks, Meryl Streep, Brad Pitt"
            className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-600 rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/50 transition-all"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-gray-400 text-sm font-medium mb-2">Description *</label>
          <textarea
            required
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Write a compelling movie description..."
            className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-600 rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/50 transition-all resize-none"
          />
        </div>

        <div>
          <label className="block text-gray-400 text-sm font-medium mb-2">Poster Image URL *</label>
          <input
            type="url"
            required
            value={form.poster}
            onChange={(e) => setForm({ ...form, poster: e.target.value })}
            placeholder="https://images.unsplash.com/..."
            className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-600 rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/50 transition-all"
          />
          {form.poster && (
            <div className="mt-2 w-16 h-24 rounded-lg overflow-hidden border border-white/10">
              <Image src={form.poster} alt="Poster preview" width={64} height={96} className="object-cover w-full h-full" />
            </div>
          )}
        </div>

        <div>
          <label className="block text-gray-400 text-sm font-medium mb-2">Backdrop Image URL *</label>
          <input
            type="url"
            required
            value={form.backdrop}
            onChange={(e) => setForm({ ...form, backdrop: e.target.value })}
            placeholder="https://images.unsplash.com/..."
            className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-600 rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/50 transition-all"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-gray-400 text-sm font-medium mb-2">Genres *</label>
          <div className="flex flex-wrap gap-2">
            {genres.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => handleGenreToggle(g)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                  form.genre.includes(g)
                    ? "bg-red-600 text-white"
                    : "bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-gray-400 text-sm font-medium mb-3">Tags</label>
          <div className="flex flex-wrap gap-4">
            {(
              [
                { key: "featured" as const, label: "⭐ Featured (Hero)" },
                { key: "trending" as const, label: "🔥 Trending" },
                { key: "newRelease" as const, label: "✨ New Release" },
              ]
            ).map(({ key, label }) => (
              <label key={key} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.checked })}
                  className="w-4 h-4 accent-red-500"
                />
                <span className="text-gray-300 text-sm">{label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 rounded-xl transition-all"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          {initial ? "Save Changes" : "Add Movie"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3 rounded-xl text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 transition-all font-medium"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

function MoviesContent() {
  const searchParams = useSearchParams();
  const [movieList, setMovieList] = useState<Movie[]>(() => getAdminMovies());
  const [showForm, setShowForm] = useState(searchParams.get("action") === "add");
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const filtered = movieList.filter((m) =>
    m.title.toLowerCase().includes(search.toLowerCase())
  );

  const showSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleSave = (movie: Movie) => {
    if (editingMovie) {
      updateMovie(movie);
      showSuccess(`"${movie.title}" updated successfully!`);
    } else {
      addMovie(movie);
      showSuccess(`"${movie.title}" added successfully!`);
    }
    setMovieList(getAdminMovies());
    setShowForm(false);
    setEditingMovie(null);
  };

  const handleDelete = (id: string) => {
    deleteMovie(id);
    setMovieList(getAdminMovies());
    setDeleteConfirm(null);
    showSuccess("Movie deleted.");
  };

  const handleEdit = (movie: Movie) => {
    setEditingMovie(movie);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingMovie(null);
  };

  return (
    <AdminGuard>
      <div className="p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-black text-white mb-1">Movies</h1>
            <p className="text-gray-500">{movieList.length} movies in the library</p>
          </div>
          {!showForm && (
            <button
              onClick={() => { setEditingMovie(null); setShowForm(true); }}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-3 rounded-xl transition-all shadow-lg shadow-red-600/20"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Movie
            </button>
          )}
        </div>

        {/* Success message */}
        {successMsg && (
          <div className="bg-green-500/10 border border-green-500/20 text-green-400 px-4 py-3 rounded-xl mb-6 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {successMsg}
          </div>
        )}

        {/* Add/Edit Form */}
        {showForm && (
          <div className="bg-gray-900 border border-white/10 rounded-2xl p-6 mb-8">
            <h2 className="text-white text-xl font-bold mb-6">
              {editingMovie ? `Edit: ${editingMovie.title}` : "Add New Movie"}
            </h2>
            <MovieForm
              initial={editingMovie}
              onSave={handleSave}
              onCancel={handleCancel}
            />
          </div>
        )}

        {/* Search */}
        <div className="relative mb-6">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-600 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-red-500/50 transition-all"
          />
        </div>

        {/* Movie Table */}
        <div className="bg-gray-900 border border-white/5 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left text-gray-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">Movie</th>
                  <th className="text-left text-gray-500 text-xs font-semibold uppercase tracking-wider px-4 py-4">Year</th>
                  <th className="text-left text-gray-500 text-xs font-semibold uppercase tracking-wider px-4 py-4">Rating</th>
                  <th className="text-left text-gray-500 text-xs font-semibold uppercase tracking-wider px-4 py-4">Genre</th>
                  <th className="text-left text-gray-500 text-xs font-semibold uppercase tracking-wider px-4 py-4">Tags</th>
                  <th className="text-right text-gray-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.map((movie) => (
                  <tr key={movie.id} className="hover:bg-white/2 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-gray-800">
                          {movie.poster && (
                            <Image
                              src={movie.poster}
                              alt={movie.title}
                              width={40}
                              height={56}
                              className="object-cover w-full h-full"
                            />
                          )}
                        </div>
                        <div>
                          <div className="text-white font-semibold text-sm">{movie.title}</div>
                          <div className="text-gray-500 text-xs">{movie.director}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-gray-400 text-sm">{movie.year}</td>
                    <td className="px-4 py-4">
                      <span className="flex items-center gap-1 text-yellow-400 text-sm font-semibold">
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                        {movie.rating}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-wrap gap-1">
                        {movie.genre.slice(0, 2).map((g) => (
                          <span key={g} className="text-xs text-gray-400 bg-white/5 px-2 py-0.5 rounded-full">{g}</span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex gap-1">
                        {movie.featured && <span className="text-xs bg-yellow-500/10 text-yellow-400 px-2 py-0.5 rounded-full">Featured</span>}
                        {movie.trending && <span className="text-xs bg-red-500/10 text-red-400 px-2 py-0.5 rounded-full">Trending</span>}
                        {movie.newRelease && <span className="text-xs bg-green-500/10 text-green-400 px-2 py-0.5 rounded-full">New</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEdit(movie)}
                          className="text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 p-2 rounded-lg transition-all"
                          title="Edit"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        {deleteConfirm === movie.id ? (
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => handleDelete(movie.id)}
                              className="text-xs text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 px-3 py-1.5 rounded-lg transition-all font-medium"
                            >
                              Confirm
                            </button>
                            <button
                              onClick={() => setDeleteConfirm(null)}
                              className="text-xs text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg transition-all"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setDeleteConfirm(movie.id)}
                            className="text-gray-400 hover:text-red-400 bg-white/5 hover:bg-red-500/10 p-2 rounded-lg transition-all"
                            title="Delete"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                No movies found.
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminGuard>
  );
}

export default function AdminMoviesPage() {
  return (
    <Suspense fallback={
      <AdminGuard>
        <div className="p-8 text-gray-400">Loading...</div>
      </AdminGuard>
    }>
      <MoviesContent />
    </Suspense>
  );
}
