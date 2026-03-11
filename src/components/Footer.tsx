import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <span className="text-white font-bold text-lg">
                <span className="text-red-500">Alway</span> Movie Hub
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              Your ultimate destination for movies and entertainment. Stream
              thousands of titles anytime, anywhere.
            </p>
          </div>

          {/* Browse */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Browse</h3>
            <ul className="space-y-2">
              {["Home", "Browse All", "New Releases", "Trending"].map((item) => (
                <li key={item}>
                  <Link
                    href="/browse"
                    className="text-gray-500 hover:text-gray-300 text-sm transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Genres */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Genres</h3>
            <ul className="space-y-2">
              {["Action", "Drama", "Sci-Fi", "Horror", "Comedy", "Thriller"].map(
                (genre) => (
                  <li key={genre}>
                    <Link
                      href={`/browse?genre=${genre}`}
                      className="text-gray-500 hover:text-gray-300 text-sm transition-colors"
                    >
                      {genre}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Support</h3>
            <ul className="space-y-2">
              {["Help Center", "Terms of Service", "Privacy Policy", "Contact Us"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-gray-500 hover:text-gray-300 text-sm transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">
            © 2024 Alway Movie Hub. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-gray-600 text-xs">
              Stream in HD · 4K · Dolby Atmos
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
