import Layout from "../../components/Layout";
import MovieCard from "../../components/MovieCard";

export default function MoviesPage() {
  const movies = [
    // Add your movies array here
  ];

  return (
    <Layout title="Movies - FilmVault">
      <h1 className="text-3xl font-bold mb-8">All Movies</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </Layout>
  );
}
