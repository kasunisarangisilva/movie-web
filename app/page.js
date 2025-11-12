import Layout from "../components/Layout";
import MovieCard from "../components/MovieCard";

export default function Home() {
  const featuredMovies = [
    {
      id: 1,
      title: "Inception",
      year: 2010,
      rating: 8.8,
      genre: ["Action", "Sci-Fi", "Thriller"],
      image: "https://via.placeholder.com/300x450",
      downloadLink: "#",
    },
    {
      id: 2,
      title: "The Dark Knight",
      year: 2008,
      rating: 9.0,
      genre: ["Action", "Crime", "Drama"],
      image: "https://via.placeholder.com/300x450",
      downloadLink: "#",
    },
    {
      id: 3,
      title: "Interstellar",
      year: 2014,
      rating: 8.6,
      genre: ["Adventure", "Drama", "Sci-Fi"],
      image: "https://via.placeholder.com/300x450",
      downloadLink: "#",
    },
    {
      id: 4,
      title: "Pulp Fiction",
      year: 1994,
      rating: 8.9,
      genre: ["Crime", "Drama"],
      image: "https://via.placeholder.com/300x450",
      downloadLink: "#",
    },
  ];

  const latestMovies = [
    {
      id: 5,
      title: "Dune: Part Two",
      year: 2024,
      rating: 8.7,
      genre: ["Action", "Adventure", "Drama"],
      image: "https://via.placeholder.com/300x450",
      downloadLink: "#",
    },
    {
      id: 6,
      title: "Oppenheimer",
      year: 2023,
      rating: 8.3,
      genre: ["Biography", "Drama", "History"],
      image: "https://via.placeholder.com/300x450",
      downloadLink: "#",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="hero bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-8 mb-12">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-bold mb-4">
            Unlimited Movies & TV Shows
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Download your favorite content in high quality. Fast, secure, and
            easy to use.
          </p>
          <div className="flex space-x-4">
            <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
              Browse Movies
            </button>
            <button className="border border-gray-600 hover:border-gray-400 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
              Popular TV Shows
            </button>
          </div>
        </div>
      </section>

      {/* Featured Movies */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Featured Movies</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* Latest Movies */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Latest Releases</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {latestMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-800 rounded-2xl p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-red-600 mb-2">10,000+</div>
            <div className="text-gray-300">Movies Available</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-red-600 mb-2">5,000+</div>
            <div className="text-gray-300">TV Shows</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-red-600 mb-2">4K</div>
            <div className="text-gray-300">Quality Content</div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
