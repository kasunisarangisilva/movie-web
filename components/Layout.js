"use client";
import Link from "next/link";

export default function Layout({
  children,
  title = "FilmVault - Download Movies",
}) {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Navigation */}
      <nav className="bg-gray-800 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="text-2xl font-bold text-red-600">
              FilmVault
            </Link>

            <div className="flex space-x-6">
              <Link href="/" className="hover:text-red-400 transition-colors">
                Home
              </Link>
              <Link
                href="/movies"
                className="hover:text-red-400 transition-colors"
              >
                Movies
              </Link>
              <Link
                href="/tv-shows"
                className="hover:text-red-400 transition-colors"
              >
                TV Shows
              </Link>
              <Link
                href="/search"
                className="hover:text-red-400 transition-colors"
              >
                Search
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">{children}</main>

      {/* Footer */}
      <footer className="bg-gray-800 border-t border-gray-700 py-8">
        <div className="container mx-auto px-4 text-center text-gray-400">
          <p>&copy; 2024 FilmVault. All rights reserved.</p>
          <p className="text-sm mt-2">This is for educational purposes only.</p>
        </div>
      </footer>
    </div>
  );
}
