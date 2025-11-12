"use client";
import Link from "next/link";

export default function MovieCard({ movie }) {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
      <div className="relative">
        <img
          src={movie.image}
          alt={movie.title}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded text-sm font-semibold">
          {movie.rating}/10
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 space-y-2">
            <Link
              href={`/movie/${movie.id}`}
              className="bg-white text-gray-900 px-4 py-2 rounded font-semibold hover:bg-gray-200 transition-colors block text-center"
            >
              View Details
            </Link>
            <button className="bg-red-600 text-white px-4 py-2 rounded font-semibold hover:bg-red-700 transition-colors w-full">
              Download
            </button>
          </div>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1 truncate">{movie.title}</h3>
        <div className="flex justify-between items-center text-sm text-gray-400 mb-2">
          <span>{movie.year}</span>
          <span>{movie.genre.slice(0, 2).join(", ")}</span>
        </div>
        <div className="flex space-x-2">
          {movie.genre.slice(0, 2).map((genre, index) => (
            <span
              key={index}
              className="bg-gray-700 text-gray-300 px-2 py-1 rounded text-xs"
            >
              {genre}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
